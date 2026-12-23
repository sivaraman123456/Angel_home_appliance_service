import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/config/business";

export function ContactSection() {
  const whatsappUrl = getWhatsAppUrl(businessConfig.whatsappMessages.general);

  return (
    <section id="contact" className="py-16 sm:py-20 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
                Contact Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                Need Appliance Repair Support?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Reach out by phone, WhatsApp, or book a doorstep technician
                visit online. Our team serves households across{" "}
                {businessConfig.location.city}.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/book-service"
                  className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                >
                  Book a Service
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-navy-200 px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-navy-50 transition-colors"
                >
                  Open Contact Page
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={businessConfig.contact.phoneHref}
                className="rounded-2xl border border-slate-200 p-5 hover:border-orange-300 hover:bg-orange-50/40 transition-colors"
              >
                <Phone className="h-5 w-5 text-orange-500 mb-2.5" aria-hidden="true" />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </div>
                <div className="mt-1 text-sm font-bold text-navy-900">
                  {businessConfig.contact.phoneDisplay}
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-slate-200 p-5 hover:border-orange-300 hover:bg-orange-50/40 transition-colors"
              >
                <MessageCircle
                  className="h-5 w-5 text-[#25D366] mb-2.5"
                  aria-hidden="true"
                />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  WhatsApp
                </div>
                <div className="mt-1 text-sm font-bold text-navy-900">
                  {businessConfig.contact.whatsappDisplay}
                </div>
              </a>

              <a
                href={businessConfig.contact.emailHref}
                className="rounded-2xl border border-slate-200 p-5 hover:border-orange-300 hover:bg-orange-50/40 transition-colors"
              >
                <Mail className="h-5 w-5 text-orange-500 mb-2.5" aria-hidden="true" />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </div>
                <div className="mt-1 text-sm font-bold text-navy-900 break-all">
                  {businessConfig.contact.email}
                </div>
              </a>

              <div className="rounded-2xl border border-slate-200 p-5">
                <Clock className="h-5 w-5 text-orange-500 mb-2.5" aria-hidden="true" />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Business Hours
                </div>
                <div className="mt-1 text-sm font-bold text-navy-900">
                  {businessConfig.hours.display}
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-orange-500 shrink-0" aria-hidden="true" />
                  {businessConfig.location.city}, {businessConfig.location.state}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
