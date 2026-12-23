import crypto from "node:crypto";
import { getEnv } from "../../config/env.js";
import { MetaCloudWhatsAppProvider } from "./metaCloudProvider.js";
import { MockWhatsAppProvider } from "./mockProvider.js";
import type {
  BookingConfirmationPayload,
  WhatsAppProvider,
  WhatsAppSendResult,
} from "./types.js";

export function createWhatsAppProvider(): WhatsAppProvider {
  const { whatsapp } = getEnv();
  if (whatsapp.provider === "meta") {
    return new MetaCloudWhatsAppProvider({
      graphApiVersion: whatsapp.graphApiVersion,
      phoneNumberId: whatsapp.phoneNumberId,
      accessToken: whatsapp.accessToken,
      templateName: whatsapp.templateName,
      templateLang: whatsapp.templateLang,
      timeoutMs: whatsapp.timeoutMs,
    });
  }
  return new MockWhatsAppProvider();
}

export class WhatsAppNotificationService {
  private readonly provider: WhatsAppProvider;

  constructor(provider?: WhatsAppProvider) {
    this.provider = provider ?? createWhatsAppProvider();
  }

  async sendBookingConfirmation(
    payload: BookingConfirmationPayload
  ): Promise<WhatsAppSendResult> {
    return this.provider.sendBookingConfirmation(payload);
  }
}

/**
 * Verifies Meta X-Hub-Signature-256 header using HMAC-SHA256 and timing-safe comparison.
 */
export function verifyMetaWebhookSignature(
  rawBody: Buffer,
  signatureHeader: string | undefined,
  appSecret: string
): boolean {
  if (!appSecret || !signatureHeader) {
    return false;
  }

  const expectedPrefix = "sha256=";
  if (!signatureHeader.startsWith(expectedPrefix)) {
    return false;
  }

  const receivedHex = signatureHeader.slice(expectedPrefix.length);
  const expectedHex = crypto
    .createHmac("sha256", appSecret)
    .update(rawBody)
    .digest("hex");

  const receivedBuf = Buffer.from(receivedHex, "hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");

  if (receivedBuf.length !== expectedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(receivedBuf, expectedBuf);
}
