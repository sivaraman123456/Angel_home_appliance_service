import { getEnv } from "../config/env.js";
import {
  Booking,
  type BookingDocument,
  type WhatsAppNotificationStatus,
} from "../models/Booking.js";
import type { CreateBookingInput } from "../validators/bookingValidator.js";
import { generateBookingId } from "../utils/bookingId.js";
import { WhatsAppNotificationService } from "./whatsapp/whatsappService.js";

export interface CreateBookingResult {
  booking: BookingDocument;
  duplicate: boolean;
}

export interface MetaWebhookStatusItem {
  id: string;
  status: string;
  timestamp?: string;
  errors?: Array<{ code?: number; title?: string; message?: string }>;
}

const STATUS_RANK: Record<WhatsAppNotificationStatus, number> = {
  pending: 0,
  skipped: 0,
  failed: 1,
  sent: 2,
  delivered: 3,
  read: 4,
};

export async function createBookingWithNotification(
  input: CreateBookingInput,
  whatsappService = new WhatsAppNotificationService()
): Promise<CreateBookingResult> {
  if (input.idempotencyKey) {
    const existing = await Booking.findOne({
      idempotencyKey: input.idempotencyKey,
    });
    if (existing) {
      return { booking: existing, duplicate: true };
    }
  }

  const bookingId = generateBookingId();
  const { whatsapp } = getEnv();

  let booking: BookingDocument;
  try {
    booking = await Booking.create({
      bookingId,
      customerName: input.customerName,
      mobile: input.mobile,
      email: input.email || undefined,
      applianceType: input.applianceType,
      applianceBrand: input.applianceBrand || undefined,
      problemDescription: input.problemDescription,
      address: input.address,
      area: input.area,
      pincode: input.pincode,
      preferredDate: input.preferredDate,
      preferredTimeSlot: input.preferredTimeSlot,
      consentAccepted: input.consentAccepted,
      whatsappConsent: Boolean(input.whatsappConsent),
      idempotencyKey: input.idempotencyKey || undefined,
      status: "pending",
      whatsappNotification: {
        status: input.whatsappConsent ? "pending" : "skipped",
        templateName: input.whatsappConsent ? whatsapp.templateName : undefined,
        attempts: 0,
      },
    });
  } catch (err: unknown) {
    const mongoErr = err as { code?: number };
    if (mongoErr?.code === 11000 && input.idempotencyKey) {
      const existing = await Booking.findOne({
        idempotencyKey: input.idempotencyKey,
      });
      if (existing) {
        return { booking: existing, duplicate: true };
      }
    }
    throw err;
  }

  if (!input.whatsappConsent) {
    return { booking, duplicate: false };
  }

  try {
    const sendResult = await whatsappService.sendBookingConfirmation({
      mobile: booking.mobile,
      customerName: booking.customerName,
      bookingId: booking.bookingId,
      applianceService: booking.applianceType,
      preferredVisitDate: booking.preferredDate,
    });

    booking.whatsappNotification = {
      status: sendResult.ok ? "sent" : "failed",
      messageId: sendResult.messageId,
      templateName: whatsapp.templateName,
      attempts: sendResult.attempts,
      sentAt: sendResult.ok ? new Date() : undefined,
      errorCode: sendResult.errorCode,
      errorMessage: sendResult.errorMessage,
    };
    await booking.save();
  } catch (err) {
    booking.whatsappNotification = {
      status: "failed",
      templateName: whatsapp.templateName,
      attempts: 1,
      errorCode: "UNEXPECTED_NOTIFICATION_ERROR",
      errorMessage:
        err instanceof Error ? err.message : "Failed to send notification",
    };
    await booking.save();
  }

  return { booking, duplicate: false };
}

export async function processWhatsAppWebhookStatuses(
  statuses: MetaWebhookStatusItem[]
): Promise<{ updated: number; ignored: number }> {
  let updated = 0;
  let ignored = 0;

  for (const item of statuses) {
    if (!item.id || !item.status) {
      ignored++;
      continue;
    }

    const mappedStatus = item.status.toLowerCase() as WhatsAppNotificationStatus;
    if (!["sent", "delivered", "read", "failed"].includes(mappedStatus)) {
      ignored++;
      continue;
    }

    const booking = await Booking.findOne({
      "whatsappNotification.messageId": item.id,
    });
    if (!booking) {
      ignored++;
      continue;
    }

    const eventKey = `${item.id}:${mappedStatus}:${item.timestamp ?? ""}`;
    if (booking.whatsappNotification.lastWebhookEventId === eventKey) {
      ignored++;
      continue;
    }

    const currentRank = STATUS_RANK[booking.whatsappNotification.status] ?? 0;
    const incomingRank = STATUS_RANK[mappedStatus] ?? 0;

    if (incomingRank < currentRank) {
      ignored++;
      continue;
    }

    booking.whatsappNotification.status = mappedStatus;
    booking.whatsappNotification.lastWebhookEventId = eventKey;

    if (mappedStatus === "sent" && !booking.whatsappNotification.sentAt) {
      booking.whatsappNotification.sentAt = new Date();
    } else if (mappedStatus === "delivered") {
      booking.whatsappNotification.deliveredAt = new Date();
    } else if (mappedStatus === "read") {
      booking.whatsappNotification.readAt = new Date();
    } else if (mappedStatus === "failed") {
      const firstErr = item.errors?.[0];
      booking.whatsappNotification.errorCode = firstErr?.code
        ? `META_${firstErr.code}`
        : "WEBHOOK_FAILED";
      booking.whatsappNotification.errorMessage =
        firstErr?.message ?? firstErr?.title ?? "Delivery failed";
    }

    await booking.save();
    updated++;
  }

  return { updated, ignored };
}
