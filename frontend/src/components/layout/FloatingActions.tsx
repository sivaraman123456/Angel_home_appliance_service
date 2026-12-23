"use client";

import { MessageCircle, Phone } from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/config/business";

export function FloatingActions() {
  const whatsappUrl = getWhatsAppUrl(businessConfig.whatsappMessages.general);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Mobile Click-to-Call Button */}
      <a
        href={businessConfig.contact.phoneHref}
        aria-label="Call for appliance repair"
        className="md:hidden inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg ring-2 ring-white hover:bg-navy-800 transition-transform hover:scale-105"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-white hover:bg-[#1ebe5d] transition-all hover:scale-105"
      >
        <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
