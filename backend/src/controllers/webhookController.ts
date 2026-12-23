import type { NextFunction, Request, Response } from "express";
import { getEnv } from "../config/env.js";
import { verifyMetaWebhookSignature } from "../services/whatsapp/whatsappService.js";
import {
  processWhatsAppWebhookStatuses,
  type MetaWebhookStatusItem,
} from "../services/bookingService.js";

export interface RequestWithRawBody extends Request {
  rawBody?: Buffer;
}

interface MetaWebhookBody {
  object?: string;
  entry?: Array<{
    changes?: Array<{
      value?: {
        statuses?: MetaWebhookStatusItem[];
      };
    }>;
  }>;
}

export function verifyWebhookChallenge(req: Request, res: Response): void {
  const { whatsapp } = getEnv();
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (
    mode === "subscribe" &&
    typeof token === "string" &&
    whatsapp.webhookVerifyToken &&
    token === whatsapp.webhookVerifyToken
  ) {
    res.status(200).send(challenge);
    return;
  }

  res.status(403).json({ success: false, message: "Forbidden" });
}

export async function handleWhatsAppWebhook(
  req: RequestWithRawBody,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { whatsapp } = getEnv();
    const signature = req.header("x-hub-signature-256");

    if (whatsapp.appSecret) {
      const rawBody =
        req.rawBody ?? Buffer.from(JSON.stringify(req.body ?? {}));
      const valid = verifyMetaWebhookSignature(
        rawBody,
        signature,
        whatsapp.appSecret
      );
      if (!valid) {
        res.status(401).json({
          success: false,
          message: "Invalid webhook signature",
        });
        return;
      }
    }

    const payload = req.body as MetaWebhookBody;
    const statuses: MetaWebhookStatusItem[] = [];

    for (const entry of payload.entry ?? []) {
      for (const change of entry.changes ?? []) {
        if (Array.isArray(change.value?.statuses)) {
          statuses.push(...change.value.statuses);
        }
      }
    }

    const result = await processWhatsAppWebhookStatuses(statuses);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
}
