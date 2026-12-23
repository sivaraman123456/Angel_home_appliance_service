import dotenv from "dotenv";

dotenv.config();

export interface AppEnv {
  port: number;
  nodeEnv: string;
  mongodbUri: string;
  corsOrigin: string;
  whatsapp: {
    provider: "mock" | "meta";
    graphApiVersion: string;
    phoneNumberId: string;
    accessToken: string;
    templateName: string;
    templateLang: string;
    webhookVerifyToken: string;
    appSecret: string;
    timeoutMs: number;
  };
}

export function getEnv(): AppEnv {
  const providerRaw = (process.env.WHATSAPP_PROVIDER ?? "mock").toLowerCase();
  const provider = providerRaw === "meta" ? "meta" : "mock";

  return {
    port: Number(process.env.PORT ?? 5000),
    nodeEnv: process.env.NODE_ENV ?? "development",
    mongodbUri: process.env.MONGODB_URI ?? "",
    corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
    whatsapp: {
      provider,
      graphApiVersion: process.env.META_GRAPH_API_VERSION ?? "v21.0",
      phoneNumberId: process.env.META_WHATSAPP_PHONE_NUMBER_ID ?? "",
      accessToken: process.env.META_WHATSAPP_ACCESS_TOKEN ?? "",
      templateName:
        process.env.META_WHATSAPP_TEMPLATE_NAME ?? "booking_confirmation",
      templateLang: process.env.META_WHATSAPP_TEMPLATE_LANG ?? "en",
      webhookVerifyToken: process.env.META_WEBHOOK_VERIFY_TOKEN ?? "",
      appSecret: process.env.META_APP_SECRET ?? "",
      timeoutMs: Number(process.env.WHATSAPP_REQUEST_TIMEOUT_MS ?? 8000),
    },
  };
}
