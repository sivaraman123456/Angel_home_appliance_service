import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import { getEnv } from "./config/env.js";
import type { RequestWithRawBody } from "./controllers/webhookController.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { createBookingRouter } from "./routes/bookingRoutes.js";
import { createWebhookRouter } from "./routes/webhookRoutes.js";
import type { WhatsAppNotificationService } from "./services/whatsapp/whatsappService.js";

export function createApp(
  whatsappService?: WhatsAppNotificationService
): Express {
  const app = express();
  const { corsOrigin } = getEnv();

  app.use(helmet());
  app.use(
    cors({
      origin: corsOrigin.split(",").map((s) => s.trim()),
      methods: ["GET", "POST", "PATCH", "OPTIONS"],
    })
  );

  app.use(
    express.json({
      limit: "256kb",
      verify: (req, _res, buf) => {
        (req as RequestWithRawBody).rawBody = buf;
      },
    })
  );

  app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use("/api/bookings", createBookingRouter(whatsappService));
  app.use("/api/webhooks", createWebhookRouter());

  app.use(errorHandler);

  return app;
}
