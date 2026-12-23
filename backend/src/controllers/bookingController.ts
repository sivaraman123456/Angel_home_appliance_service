import type { NextFunction, Request, Response } from "express";
import { createBookingSchema } from "../validators/bookingValidator.js";
import { createBookingWithNotification } from "../services/bookingService.js";
import { WhatsAppNotificationService } from "../services/whatsapp/whatsappService.js";

export function createBookingController(
  whatsappService?: WhatsAppNotificationService
) {
  return async function postBooking(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const headerIdempotencyKey = req.header("x-idempotency-key");
      const parsed = createBookingSchema.safeParse({
        ...req.body,
        idempotencyKey:
          req.body?.idempotencyKey ?? headerIdempotencyKey ?? undefined,
      });

      if (!parsed.success) {
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      const { booking, duplicate } = await createBookingWithNotification(
        parsed.data,
        whatsappService
      );

      res.status(duplicate ? 200 : 201).json({
        success: true,
        duplicate,
        message: duplicate
          ? "Booking already registered"
          : "Booking created successfully",
        data: {
          bookingId: booking.bookingId,
          status: booking.status,
          customerName: booking.customerName,
          applianceType: booking.applianceType,
          preferredDate: booking.preferredDate,
          preferredTimeSlot: booking.preferredTimeSlot,
          whatsappConsent: booking.whatsappConsent,
          whatsappNotification: {
            status: booking.whatsappNotification.status,
            messageId: booking.whatsappNotification.messageId,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  };
}
