import type {
  BookingConfirmationPayload,
  WhatsAppProvider,
  WhatsAppSendResult,
} from "./types.js";

export interface MetaCloudProviderConfig {
  graphApiVersion: string;
  phoneNumberId: string;
  accessToken: string;
  templateName: string;
  templateLang: string;
  timeoutMs: number;
  maxRetries?: number;
  fetchImpl?: typeof fetch;
}

interface MetaGraphErrorPayload {
  error?: {
    message?: string;
    code?: number;
    error_subcode?: number;
  };
}

interface MetaGraphSuccessPayload {
  messages?: Array<{ id?: string }>;
}

function formatIndianWhatsAppNumber(mobile: string): string {
  const digits = mobile.replace(/\D/g, "");
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class MetaCloudWhatsAppProvider implements WhatsAppProvider {
  public readonly name = "meta" as const;
  private readonly config: MetaCloudProviderConfig;
  private readonly maxRetries: number;
  private readonly fetchImpl: typeof fetch;

  constructor(config: MetaCloudProviderConfig) {
    this.config = config;
    this.maxRetries = config.maxRetries ?? 2;
    this.fetchImpl = config.fetchImpl ?? fetch;
  }

  async sendBookingConfirmation(
    payload: BookingConfirmationPayload
  ): Promise<WhatsAppSendResult> {
    if (!this.config.phoneNumberId || !this.config.accessToken) {
      return {
        ok: false,
        provider: "meta",
        attempts: 0,
        errorCode: "META_CONFIG_MISSING",
        errorMessage:
          "Meta WhatsApp phoneNumberId or accessToken is not configured.",
      };
    }

    const endpoint = `https://graph.facebook.com/${this.config.graphApiVersion}/${this.config.phoneNumberId}/messages`;
    const body = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: formatIndianWhatsAppNumber(payload.mobile),
      type: "template",
      template: {
        name: this.config.templateName,
        language: { code: this.config.templateLang },
        components: [
          {
            type: "body",
            parameters: [
              { type: "text", text: payload.customerName },
              { type: "text", text: payload.bookingId },
              { type: "text", text: payload.applianceService },
              { type: "text", text: payload.preferredVisitDate },
            ],
          },
        ],
      },
    };

    let lastErrorCode = "UNKNOWN_ERROR";
    let lastErrorMessage = "Failed to send WhatsApp message.";

    for (let attempt = 1; attempt <= this.maxRetries + 1; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.config.timeoutMs);

      try {
        const response = await this.fetchImpl(endpoint, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.config.accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
          signal: controller.signal,
        });

        clearTimeout(timer);

        if (response.ok) {
          const data = (await response.json()) as MetaGraphSuccessPayload;
          const messageId = data.messages?.[0]?.id;
          return {
            ok: true,
            provider: "meta",
            messageId,
            attempts: attempt,
          };
        }

        const errorJson = (await response
          .json()
          .catch(() => ({}))) as MetaGraphErrorPayload;
        const metaCode = errorJson.error?.code;
        lastErrorCode =
          response.status === 429
            ? "RATE_LIMITED"
            : metaCode
              ? `META_${metaCode}`
              : `HTTP_${response.status}`;
        lastErrorMessage =
          errorJson.error?.message ??
          `Meta Graph API responded with HTTP ${response.status}`;

        const retryable = response.status === 429 || response.status >= 500;
        if (!retryable || attempt > this.maxRetries) {
          return {
            ok: false,
            provider: "meta",
            attempts: attempt,
            errorCode: lastErrorCode,
            errorMessage: lastErrorMessage,
          };
        }

        const retryAfterSec = Number(response.headers.get("retry-after"));
        const backoffMs =
          Number.isFinite(retryAfterSec) && retryAfterSec > 0
            ? Math.min(retryAfterSec * 1000, 3000)
            : 250 * 2 ** (attempt - 1);
        await sleep(backoffMs);
      } catch (err) {
        clearTimeout(timer);
        const isAbort = err instanceof Error && err.name === "AbortError";
        lastErrorCode = isAbort ? "PROVIDER_TIMEOUT" : "NETWORK_ERROR";
        lastErrorMessage = isAbort
          ? `Meta Graph API timed out after ${this.config.timeoutMs}ms`
          : err instanceof Error
            ? err.message
            : "Network error calling Meta Graph API";

        if (attempt > this.maxRetries) {
          return {
            ok: false,
            provider: "meta",
            attempts: attempt,
            errorCode: lastErrorCode,
            errorMessage: lastErrorMessage,
          };
        }

        await sleep(250 * 2 ** (attempt - 1));
      }
    }

    return {
      ok: false,
      provider: "meta",
      attempts: this.maxRetries + 1,
      errorCode: lastErrorCode,
      errorMessage: lastErrorMessage,
    };
  }
}
