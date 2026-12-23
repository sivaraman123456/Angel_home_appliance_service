import type { Metadata } from "next";
import { businessConfig } from "@/config/business";
import { getServiceById } from "@/data/services";

export function buildServiceMetadata(serviceId: string): Metadata {
  const service = getServiceById(serviceId);
  if (!service) {
    return {};
  }

  const canonical = `${businessConfig.seo.siteUrl}${service.slug}`;

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${service.seo.title} | ${businessConfig.name}`,
      description: service.seo.description,
      url: canonical,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: service.image,
          alt: service.imageAlt,
        },
      ],
    },
  };
}
