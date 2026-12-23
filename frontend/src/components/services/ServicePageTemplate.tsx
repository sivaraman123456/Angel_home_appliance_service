import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Wrench,
} from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/config/business";
import { applianceServices, type ApplianceService } from "@/data/services";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";

interface ServicePageTemplateProps {
  service: ApplianceService;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const whatsappUrl = getWhatsAppUrl(service.whatsappEnquiry);
  const otherServices = applianceServices.filter((s) => s.id !== service.id);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-slate-300"
            >
              <Link href="/" className="hover:text-orange-400 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-orange-300 font-medium">
                {service.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-orange-300 ring-1 ring-white/15">
                  <ServiceIcon icon={service.icon} className="h-4 w-4" />
                  {service.accentLabel} • Chennai
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                  {service.title} in Chennai
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  {service.summary}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-2">
                  <Link
                    href={`/book-service?appliance=${service.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition-colors"
                  >
                    <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                    Book {service.shortTitle} Service
                  </Link>
                  <a
                    href={businessConfig.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-navy-900 hover:bg-slate-100 transition-colors"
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
                    <MessageCircle
                      className="h-5 w-5 text-[#25D366]"
                      aria-hidden="true"
                    />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl ring-2 ring-white/20 shadow-2xl bg-navy-950">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Description & Supported Types */}
        <section className="py-14 sm:py-18 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
                  Service Overview
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900">
                  Doorstep {service.title} Across Chennai
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  {service.fullDescription}
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  {businessConfig.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 rounded-lg bg-navy-50 px-3 py-1 text-xs font-medium text-navy-800"
                    >
                      <MapPin
                        className="h-3 w-3 text-orange-500"
                        aria-hidden="true"
                      />
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-surface-muted p-6 sm:p-8">
                <h3 className="text-lg font-bold text-navy-900 mb-4 flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-orange-500" aria-hidden="true" />
                  Units We Service
                </h3>
                <ul className="space-y-3">
                  {service.applianceTypes.map((type) => (
                    <li
                      key={type}
                      className="flex items-center gap-2.5 text-sm font-medium text-navy-900"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-orange-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{type}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Common Appliance Problems */}
        <section className="py-14 sm:py-18 bg-surface-muted">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="inline-block rounded-full bg-navy-900/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-900">
                Diagnostics
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-navy-900">
                Common {service.shortTitle} Problems We Fix
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.commonProblems.map((problem) => (
                <div
                  key={problem}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <AlertCircle
                    className="h-5 w-5 text-orange-500 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-navy-900 leading-relaxed">
                    {problem}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Repair Process */}
        <section className="py-14 sm:py-18 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
                Repair Process
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-navy-900">
                How Our {service.shortTitle} Service Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.repairProcess.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-slate-200 bg-navy-50/40 p-6"
                >
                  <div className="text-2xl font-extrabold text-orange-500 mb-3">
                    0{index + 1}
                  </div>
                  <h3 className="text-base font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-3xl bg-navy-900 text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold">
                  Ready to Book Your {service.shortTitle} Visit?
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Pick your preferred date and time slot in Chennai—no hidden
                  steps.
                </p>
              </div>
              <Link
                href={`/book-service?appliance=${service.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors shrink-0"
              >
                Book Service Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Service FAQs */}
        <section className="py-14 sm:py-18 bg-surface-muted">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900">
                {service.shortTitle} FAQs
              </h2>
            </div>
            <ServiceFaqAccordion faqs={service.faqs} />
          </div>
        </section>

        {/* Contact Options & Other Services */}
        <section className="py-14 sm:py-18 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <a
                href={businessConfig.contact.phoneHref}
                className="rounded-2xl border border-slate-200 p-6 hover:border-orange-300 hover:bg-orange-50/30 transition-colors"
              >
                <Phone className="h-5 w-5 text-orange-500 mb-3" aria-hidden="true" />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Call for {service.shortTitle}
                </div>
                <div className="mt-1 text-base font-bold text-navy-900">
                  {businessConfig.contact.phoneDisplay}
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-slate-200 p-6 hover:border-orange-300 hover:bg-orange-50/30 transition-colors"
              >
                <MessageCircle
                  className="h-5 w-5 text-[#25D366] mb-3"
                  aria-hidden="true"
                />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  WhatsApp Enquiry
                </div>
                <div className="mt-1 text-base font-bold text-navy-900">
                  {businessConfig.contact.whatsappDisplay}
                </div>
              </a>

              <a
                href={businessConfig.contact.emailHref}
                className="rounded-2xl border border-slate-200 p-6 hover:border-orange-300 hover:bg-orange-50/30 transition-colors"
              >
                <Mail className="h-5 w-5 text-orange-500 mb-3" aria-hidden="true" />
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email Support
                </div>
                <div className="mt-1 text-base font-bold text-navy-900 break-all">
                  {businessConfig.contact.email}
                </div>
              </a>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <h3 className="text-lg font-bold text-navy-900 mb-4">
                Explore Other Appliance Services
              </h3>
              <div className="flex flex-wrap gap-3">
                {otherServices.map((item) => (
                  <Link
                    key={item.id}
                    href={item.slug}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-navy-900 hover:border-orange-300 hover:bg-orange-50 transition-colors"
                  >
                    <ServiceIcon
                      icon={item.icon}
                      className="h-4 w-4 text-orange-500"
                    />
                    {item.title}
                  </Link>
                ))}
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
