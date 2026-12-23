import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createBookingController } from "../controllers/bookingController.js";
import type { WhatsAppNotificationService } from "../services/whatsapp/whatsappService.js";

const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many booking requests. Please try again shortly.",
  },
});

export function createBookingRouter(
  whatsappService?: WhatsAppNotificationService
): Router {
  const router = Router();
  const postBooking = createBookingController(whatsappService);

  router.post("/", bookingLimiter, postBooking);

  return router;
}
