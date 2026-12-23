import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/config/business";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${businessConfig.name} in Chennai by phone, WhatsApp, or email for AC, washing machine, refrigerator, microwave oven, and water purifier repair.`,
  alternates: {
    canonical: `${businessConfig.seo.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl(businessConfig.whatsappMessages.general);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-orange-300 ring-1 ring-white/15">
                Contact {businessConfig.name}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Get in Touch With Us
              </h1>
              <p className="text-base sm:text-lg text-slate-200">
                Reach out for appliance repair enquiries, service area checks,
                or booking assistance in Chennai.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Details & Form */}
        <section className="py-14 sm:py-18 bg-surface-muted">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Contact Cards */}
              <div className="lg:col-span-5 space-y-4">
                <a
                  href={businessConfig.contact.phoneHref}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-orange-300 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone Number
                    </div>
                    <div className="mt-0.5 text-base font-bold text-navy-900">
                      {businessConfig.contact.phoneDisplay}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Tap to call directly
                    </div>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-orange-300 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#25D366]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      WhatsApp Contact
                    </div>
                    <div className="mt-0.5 text-base font-bold text-navy-900">
                      {businessConfig.contact.whatsappDisplay}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Chat with us for quick repair enquiries
                    </div>
                  </div>
                </a>

                <a
                  href={businessConfig.contact.emailHref}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-orange-300 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email
                    </div>
                    <div className="mt-0.5 text-base font-bold text-navy-900 break-all">
                      {businessConfig.contact.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Business Hours
                    </div>
                    <div className="mt-0.5 text-base font-bold text-navy-900">
                      {businessConfig.hours.display}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {businessConfig.hours.days}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Location
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-navy-900">
                        {businessConfig.location.addressPlaceholder}
                      </div>
                    </div>
                  </div>
                  <a
                    href={businessConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold text-navy-900">
                      Send an Enquiry
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Need to schedule a technician visit right away?{" "}
                      <Link
                        href="/book-service"
                        className="font-semibold text-orange-600 hover:underline"
                      >
                        Use the Book Service form
                      </Link>
                      .
                    </p>
                  </div>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
