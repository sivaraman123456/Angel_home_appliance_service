import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/config/business";
import { applianceServices } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function HeroSection() {
  const whatsappUrl = getWhatsAppUrl(businessConfig.whatsappMessages.repair);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white">
      {/* Subtle Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-orange-300 ring-1 ring-white/15">
              <ShieldCheck className="h-4 w-4 text-orange-400" aria-hidden="true" />
              Doorstep Home Appliance Care • Chennai, Tamil Nadu
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Expert Home Appliance Repair Services in Chennai
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Dependable doorstep diagnostics, maintenance, and repair for air
              conditioners, washing machines, refrigerators, microwave ovens,
              and water purifiers across Chennai.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/book-service"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition-all hover:-translate-y-0.5"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Book Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={businessConfig.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-navy-900 shadow-sm hover:bg-slate-100 transition-all"
              >
                <Phone className="h-5 w-5 text-orange-500" aria-hidden="true" />
                Call Now
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-base font-medium text-white hover:bg-white/15 transition-colors"
              >
                <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            {/* Key Service Highlights (no fake stats) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400 shrink-0" aria-hidden="true" />
                <span>Doorstep Inspection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400 shrink-0" aria-hidden="true" />
                <span>Upfront Repair Estimate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400 shrink-0" aria-hidden="true" />
                <span>Convenient Time Slots</span>
              </div>
            </div>
          </div>

          {/* Right Visual Appliance Grid Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white/10 backdrop-blur-md p-6 sm:p-7 ring-1 ring-white/20 shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                    Appliances We Service
                  </p>
                  <h2 className="text-lg font-bold text-white">
                    Complete Home Coverage
                  </h2>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white animate-float-slow">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {applianceServices.map((service, index) => (
                  <Link
                    key={service.id}
                    href={service.slug}
                    className={`group flex items-center gap-3 rounded-2xl bg-navy-950/60 p-3.5 ring-1 ring-white/10 hover:bg-white hover:text-navy-900 transition-all ${
                      index === applianceServices.length - 1 ? "col-span-2" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {service.shortTitle}
                      </div>
                      <div className="text-[11px] text-slate-300 group-hover:text-slate-500 truncate">
                        View details →
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-navy-950/70 px-4 py-3 text-xs text-slate-300 flex items-center justify-between gap-2">
                <span>Working Hours: {businessConfig.hours.display}</span>
                <Link
                  href="/book-service"
                  className="font-semibold text-orange-400 hover:text-orange-300 shrink-0"
                >
                  Schedule Visit →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
