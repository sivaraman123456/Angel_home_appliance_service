import { z } from "zod";

export const ALLOWED_APPLIANCE_TYPES = [
  "AC Repair and Service",
  "Washing Machine Repair",
  "Refrigerator Repair",
  "Microwave Oven Repair",
  "Water Purifier Service",
] as const;

export const ALLOWED_TIME_SLOTS = [
  "08:00 AM - 11:00 AM",
  "11:00 AM - 02:00 PM",
  "02:00 PM - 05:00 PM",
  "05:00 PM - 08:00 PM",
] as const;

export const createBookingSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  applianceType: z.enum(ALLOWED_APPLIANCE_TYPES, {
    errorMap: () => ({ message: "Please select a valid appliance service" }),
  }),
  applianceBrand: z.string().trim().max(60).optional().or(z.literal("")),
  problemDescription: z
    .string()
    .trim()
    .min(10, "Please describe the problem in at least 10 characters")
    .max(1000, "Problem description is too long"),
  address: z
    .string()
    .trim()
    .min(8, "Please enter your complete street/door address")
    .max(300, "Address is too long"),
  area: z
    .string()
    .trim()
    .min(2, "Please select or enter your Chennai area")
    .max(100),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Preferred date must be YYYY-MM-DD")
    .refine((val) => {
      const today = new Date().toISOString().slice(0, 10);
      return val >= today;
    }, "Preferred date cannot be in the past"),
  preferredTimeSlot: z.enum(ALLOWED_TIME_SLOTS, {
    errorMap: () => ({ message: "Please select a valid time slot" }),
  }),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "You must accept service terms to submit a booking",
    }),
  }),
  whatsappConsent: z.boolean().optional().default(false),
  idempotencyKey: z.string().trim().min(8).max(128).optional(),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
