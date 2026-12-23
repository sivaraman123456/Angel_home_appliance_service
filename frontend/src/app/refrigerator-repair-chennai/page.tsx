import type { Metadata } from "next";
import { getServiceById } from "@/data/services";
import { buildServiceMetadata } from "@/lib/seo";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const SERVICE_ID = "refrigerator-repair";

export const metadata: Metadata = buildServiceMetadata(SERVICE_ID);

export default function RefrigeratorRepairPage() {
  const service = getServiceById(SERVICE_ID)!;
  return <ServicePageTemplate service={service} />;
}
