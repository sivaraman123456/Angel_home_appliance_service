import crypto from "node:crypto";
import type {
  BookingConfirmationPayload,
  WhatsAppProvider,
  WhatsAppSendResult,
} from "./types.js";

export class MockWhatsAppProvider implements WhatsAppProvider {
  public readonly name = "mock" as const;

  async sendBookingConfirmation(
    payload: BookingConfirmationPayload
  ): Promise<WhatsAppSendResult> {
    const messageId = `wamid.mock.${Date.now()}.${crypto
      .randomBytes(4)
      .toString("hex")}`;

    if (process.env.NODE_ENV !== "test") {
      console.info(
        `[MockWhatsAppProvider] Sent template to +91${payload.mobile} | booking=${payload.bookingId} | messageId=${messageId}`
      );
    }

    return {
      ok: true,
      provider: "mock",
      messageId,
      attempts: 1,
    };
  }
}
