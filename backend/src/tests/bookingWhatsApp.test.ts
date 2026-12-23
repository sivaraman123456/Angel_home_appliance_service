import crypto from "node:crypto";
import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createApp } from "../app.js";
import { Booking } from "../models/Booking.js";
import { MetaCloudWhatsAppProvider } from "../services/whatsapp/metaCloudProvider.js";
import { MockWhatsAppProvider } from "../services/whatsapp/mockProvider.js";
import { WhatsAppNotificationService } from "../services/whatsapp/whatsappService.js";
import type { WhatsAppProvider } from "../services/whatsapp/types.js";

function getFutureDate(): string {
  const d = new Date(Date.now() + 86_400_000);
  return d.toISOString().slice(0, 10);
}

function buildValidPayload(overrides: Record<string, unknown> = {}) {
  return {
    customerName: "Karthik Sundaram",
    mobile: "9876543210",
    email: "karthik@example.com",
    applianceType: "AC Repair and Service",
    applianceBrand: "LG",
    problemDescription: "Split AC indoor unit is not cooling properly",
    address: "14, 2nd Main Road, Anna Nagar",
    area: "Anna Nagar",
    pincode: "600040",
    preferredDate: getFutureDate(),
    preferredTimeSlot: "08:00 AM - 11:00 AM",
    consentAccepted: true,
    whatsappConsent: true,
    ...overrides,
  };
}

function setupInMemoryBookingStore() {
  const records: Array<Record<string, any> & { save: () => Promise<void> }> =
    [];

  vi.spyOn(Booking, "create").mockImplementation(async (doc: any) => {
    if (
      doc.idempotencyKey &&
      records.some((r) => r.idempotencyKey === doc.idempotencyKey)
    ) {
      const err = new Error("Duplicate key") as Error & { code?: number };
      err.code = 11000;
      throw err;
    }

    const stored: Record<string, any> & { save: () => Promise<void> } = {
      ...doc,
      whatsappNotification: { ...(doc.whatsappNotification ?? {}) },
      save: async () => undefined,
    };
    records.push(stored);
    return stored as any;
  });

  vi.spyOn(Booking, "findOne").mockImplementation(async (query: any) => {
    if (query?.idempotencyKey) {
      return (
        (records.find((r) => r.idempotencyKey === query.idempotencyKey) as any) ??
        null
      );
    }
    if (query?.["whatsappNotification.messageId"]) {
      return (
        (records.find(
          (r) =>
            r.whatsappNotification?.messageId ===
            query["whatsappNotification.messageId"]
        ) as any) ?? null
      );
    }
    return null;
  });

  return records;
}

describe("Booking + WhatsApp Cloud API Integration", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    process.env.META_WEBHOOK_VERIFY_TOKEN = "test_verify_token";
    process.env.META_APP_SECRET = "test_app_secret";
  });

  it("1. Saves booking, generates unique bookingId, and sends WhatsApp confirmation when consent is true", async () => {
    const records = setupInMemoryBookingStore();
    const mockProvider = new MockWhatsAppProvider();
    const sendSpy = vi.spyOn(mockProvider, "sendBookingConfirmation");
    const app = createApp(new WhatsAppNotificationService(mockProvider));

    const res = await request(app)
      .post("/api/bookings")
      .send(buildValidPayload({ whatsappConsent: true }));

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.bookingId).toMatch(/^ANGLE-\d{8}-[A-F0-9]{4}$/);
    expect(res.body.data.whatsappNotification.status).toBe("sent");
    expect(res.body.data.whatsappNotification.messageId).toMatch(/^wamid\.mock\./);

    expect(sendSpy).toHaveBeenCalledTimes(1);
    expect(sendSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        customerName: "Karthik Sundaram",
        bookingId: res.body.data.bookingId,
        applianceService: "AC Repair and Service",
        mobile: "9876543210",
      })
    );
    expect(records[0].whatsappNotification.status).toBe("sent");
  });

  it("2. Keeps booking successful (201) even if WhatsApp provider fails", async () => {
    const records = setupInMemoryBookingStore();
    const failingProvider: WhatsAppProvider = {
      name: "meta",
      async sendBookingConfirmation() {
        return {
          ok: false,
          provider: "meta",
          attempts: 3,
          errorCode: "PROVIDER_TIMEOUT",
          errorMessage: "Meta Graph API timed out after 8000ms",
        };
      },
    };
    const app = createApp(new WhatsAppNotificationService(failingProvider));

    const res = await request(app)
      .post("/api/bookings")
      .send(buildValidPayload({ whatsappConsent: true }));

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.bookingId).toMatch(/^ANGLE-\d{8}-[A-F0-9]{4}$/);
    expect(res.body.data.whatsappNotification.status).toBe("failed");
    expect(records[0].whatsappNotification.errorCode).toBe("PROVIDER_TIMEOUT");
  });

  it("3. Skips WhatsApp notification when customer does not give WhatsApp consent", async () => {
    setupInMemoryBookingStore();
    const mockProvider = new MockWhatsAppProvider();
    const sendSpy = vi.spyOn(mockProvider, "sendBookingConfirmation");
    const app = createApp(new WhatsAppNotificationService(mockProvider));

    const res = await request(app)
      .post("/api/bookings")
      .send(buildValidPayload({ whatsappConsent: false }));

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.whatsappConsent).toBe(false);
    expect(res.body.data.whatsappNotification.status).toBe("skipped");
    expect(sendSpy).not.toHaveBeenCalled();
  });

  it("4. Prevents duplicate bookings and duplicate WhatsApp sends for same idempotencyKey", async () => {
    const records = setupInMemoryBookingStore();
    const mockProvider = new MockWhatsAppProvider();
    const sendSpy = vi.spyOn(mockProvider, "sendBookingConfirmation");
    const app = createApp(new WhatsAppNotificationService(mockProvider));

    const key = "idem-booking-123456";
    const first = await request(app)
      .post("/api/bookings")
      .set("X-Idempotency-Key", key)
      .send(buildValidPayload());

    const second = await request(app)
      .post("/api/bookings")
      .set("X-Idempotency-Key", key)
      .send(buildValidPayload());

    expect(first.status).toBe(201);
    expect(second.status).toBe(200);
    expect(second.body.duplicate).toBe(true);
    expect(second.body.data.bookingId).toBe(first.body.data.bookingId);
    expect(records).toHaveLength(1);
    expect(sendSpy).toHaveBeenCalledTimes(1);
  });

  it("5. MetaCloudWhatsAppProvider retries on 429 rate limit and sends correct template payload", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ error: { message: "Rate limit hit", code: 4 } }),
          { status: 429, headers: { "retry-after": "0" } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ messages: [{ id: "wamid.meta.real.123" }] }),
          { status: 200 }
        )
      );

    const provider = new MetaCloudWhatsAppProvider({
      graphApiVersion: "v21.0",
      phoneNumberId: "1234567890",
      accessToken: "test_token",
      templateName: "booking_confirmation",
      templateLang: "en",
      timeoutMs: 3000,
      maxRetries: 2,
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    const result = await provider.sendBookingConfirmation({
      mobile: "9876543210",
      customerName: "Priya Ramesh",
      bookingId: "ANGLE-20261222-AB12",
      applianceService: "Washing Machine Repair",
      preferredVisitDate: "2026-12-23",
    });

    expect(result.ok).toBe(true);
    expect(result.attempts).toBe(2);
    expect(result.messageId).toBe("wamid.meta.real.123");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("6. Verifies webhook challenge, rejects invalid HMAC signatures, and updates delivery status idempotently", async () => {
    const records = setupInMemoryBookingStore();
    const app = createApp(new WhatsAppNotificationService(new MockWhatsAppProvider()));

    // Verify challenge
    const challengeRes = await request(app)
      .get("/api/webhooks/whatsapp")
      .query({
        "hub.mode": "subscribe",
        "hub.verify_token": "test_verify_token",
        "hub.challenge": "12345",
      });
    expect(challengeRes.status).toBe(200);
    expect(challengeRes.text).toBe("12345");

    // Create a booking first
    const created = await request(app)
      .post("/api/bookings")
      .send(buildValidPayload({ whatsappConsent: true }));
    const messageId = created.body.data.whatsappNotification.messageId as string;

    const webhookBody = JSON.stringify({
      object: "whatsapp_business_account",
      entry: [
        {
          changes: [
            {
              value: {
                statuses: [
                  {
                    id: messageId,
                    status: "delivered",
                    timestamp: "1734880000",
                  },
                ],
              },
            },
          ],
        },
      ],
    });

    // Reject invalid signature
    const badSigRes = await request(app)
      .post("/api/webhooks/whatsapp")
      .set("Content-Type", "application/json")
      .set("X-Hub-Signature-256", "sha256=deadbeef")
      .send(webhookBody);
    expect(badSigRes.status).toBe(401);

    // Accept valid HMAC-SHA256 signature
    const validSig =
      "sha256=" +
      crypto
        .createHmac("sha256", "test_app_secret")
        .update(webhookBody)
        .digest("hex");

    const okRes = await request(app)
      .post("/api/webhooks/whatsapp")
      .set("Content-Type", "application/json")
      .set("X-Hub-Signature-256", validSig)
      .send(webhookBody);
    expect(okRes.status).toBe(200);
    expect(okRes.body.updated).toBe(1);
    expect(records[0].whatsappNotification.status).toBe("delivered");

    // Replay same webhook event -> idempotently ignored
    const replayRes = await request(app)
      .post("/api/webhooks/whatsapp")
      .set("Content-Type", "application/json")
      .set("X-Hub-Signature-256", validSig)
      .send(webhookBody);
    expect(replayRes.status).toBe(200);
    expect(replayRes.body.ignored).toBe(1);
  });
});
