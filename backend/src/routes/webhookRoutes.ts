import { Router } from "express";
import {
  handleWhatsAppWebhook,
  verifyWebhookChallenge,
} from "../controllers/webhookController.js";

export function createWebhookRouter(): Router {
  const router = Router();

  router.get("/whatsapp", verifyWebhookChallenge);
  router.post("/whatsapp", handleWhatsAppWebhook);

  return router;
}
