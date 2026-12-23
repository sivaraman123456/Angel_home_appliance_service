import type { Metadata } from "next";

export interface ServiceAreaGroup {
  zone: string;
  areas: string[];
}

export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  location: {
    city: string;
    state: string;
    country: string;
    addressPlaceholder: string;
    googleMapsUrl: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappNumber: string; // Digits only with country code for wa.me links
    email: string;
    emailHref: string;
  };
  hours: {
    display: string;
    days: string;
    timings: string;
  };
  serviceAreas: string[];
  serviceAreaPlaceholderNote: string;
  googleReviews: {
    viewUrl: string;
    submitUrl: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    linkedin?: string;
  };
  whatsappMessages: {
    general: string;
    repair: string;
    booking: string;
  };
  seo: {
    siteUrl: string;
    defaultTitle: string;
    defaultDescription: string;
  };
}

/**
 * Centralized business configuration.
 * Replace placeholder values with verified business details before production deployment.
 */
export const businessConfig: BusinessConfig = {
  name: "ANGLE Home Appliance Services",
  shortName: "ANGLE",
  tagline: "Reliable Doorstep Home Appliance Repair & Service in Chennai",
  location: {
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    addressPlaceholder: "[YOUR SHOP / OFFICE ADDRESS], Chennai, Tamil Nadu",
    googleMapsUrl: "https://maps.google.com/?q=Chennai,Tamil+Nadu",
  },
  contact: {
    phoneDisplay: "+91 63742 30983",
    phoneHref: "tel:+916374230983",
    whatsappDisplay: "+91 63742 30983",
    whatsappNumber: "916374230983",
    email: "[YOUR BUSINESS EMAIL]",
    emailHref: "mailto:contact@example.com",
  },
  hours: {
    display: "8:00 AM – 8:00 PM",
    days: "Monday – Sunday",
    timings: "8:00 AM – 8:00 PM",
  },
  serviceAreas: [
    "Anna Nagar",
    "T. Nagar",
    "Velachery",
    "Adyar",
    "Porur",
    "Mogappair",
    "Mylapore",
    "Nungambakkam",
    "Kilpauk",
  ],
  serviceAreaPlaceholderNote:
    "Doorstep service is available across these Chennai neighborhoods. Contact us to confirm availability for nearby pincodes.",
  googleReviews: {
    viewUrl: "https://g.page/r/YOUR_GOOGLE_PROFILE_ID",
    submitUrl: "https://g.page/r/YOUR_GOOGLE_PROFILE_ID/review",
  },
  social: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
  },
  whatsappMessages: {
    general:
      "Hello, I would like to enquire about home appliance repair services in Chennai.",
    repair:
      "Hello, I need assistance with repairing a home appliance in Chennai.",
    booking:
      "Hello, I have a question regarding my appliance service booking.",
  },
  seo: {
    siteUrl: "https://example.com",
    defaultTitle: "Expert Home Appliance Repair Services in Chennai",
    defaultDescription:
      "Doorstep repair and maintenance for AC, washing machine, refrigerator, microwave oven, and water purifier across Chennai, Tamil Nadu.",
  },
};

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${businessConfig.contact.whatsappNumber}?text=${encoded}`;
}

export const defaultSiteMetadata: Metadata = {
  title: {
    default: `${businessConfig.seo.defaultTitle} | ${businessConfig.name}`,
    template: `%s | ${businessConfig.name}`,
  },
  description: businessConfig.seo.defaultDescription,
};
