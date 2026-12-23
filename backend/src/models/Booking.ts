import mongoose, { Schema, type Document, type Model } from "mongoose";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type WhatsAppNotificationStatus =
  | "pending"
  | "sent"
  | "delivered"
  | "read"
  | "failed"
  | "skipped";

export interface WhatsAppNotificationInfo {
  status: WhatsAppNotificationStatus;
  messageId?: string;
  templateName?: string;
  attempts: number;
  sentAt?: Date;
  deliveredAt?: Date;
  readAt?: Date;
  errorCode?: string;
  errorMessage?: string;
  lastWebhookEventId?: string;
}

export interface BookingDocument extends Document {
  bookingId: string;
  customerName: string;
  mobile: string;
  email?: string;
  applianceType: string;
  applianceBrand?: string;
  problemDescription: string;
  address: string;
  area: string;
  pincode: string;
  preferredDate: string;
  preferredTimeSlot: string;
  consentAccepted: boolean;
  whatsappConsent: boolean;
  idempotencyKey?: string;
  status: BookingStatus;
  whatsappNotification: WhatsAppNotificationInfo;
  createdAt: Date;
  updatedAt: Date;
}

const WhatsAppNotificationSchema = new Schema<WhatsAppNotificationInfo>(
  {
    status: {
      type: String,
      enum: ["pending", "sent", "delivered", "read", "failed", "skipped"],
      default: "pending",
      required: true,
    },
    messageId: { type: String, index: true, sparse: true },
    templateName: { type: String },
    attempts: { type: Number, default: 0, required: true },
    sentAt: { type: Date },
    deliveredAt: { type: Date },
    readAt: { type: Date },
    errorCode: { type: String },
    errorMessage: { type: String },
    lastWebhookEventId: { type: String },
  },
  { _id: false }
);

const BookingSchema = new Schema<BookingDocument>(
  {
    bookingId: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    applianceType: { type: String, required: true, trim: true },
    applianceBrand: { type: String, trim: true },
    problemDescription: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    area: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
    preferredDate: { type: String, required: true },
    preferredTimeSlot: { type: String, required: true },
    consentAccepted: { type: Boolean, required: true },
    whatsappConsent: { type: Boolean, default: false, required: true },
    idempotencyKey: { type: String, unique: true, sparse: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
      required: true,
    },
    whatsappNotification: {
      type: WhatsAppNotificationSchema,
      default: () => ({ status: "pending", attempts: 0 }),
      required: true,
    },
  },
  { timestamps: true }
);

export const Booking: Model<BookingDocument> =
  (mongoose.models.Booking as Model<BookingDocument> | undefined) ??
  mongoose.model<BookingDocument>("Booking", BookingSchema);
