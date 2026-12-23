import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { applianceServices } from "@/data/services";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${businessConfig.name} — doorstep home appliance repair and servicing across Chennai, Tamil Nadu.`,
  alternates: {
    canonical: `${businessConfig.seo.siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-orange-300 ring-1 ring-white/15">
                About {businessConfig.name}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Dependable Doorstep Appliance Care in Chennai
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {businessConfig.name} provides on-site inspection, maintenance,
                and repair services for essential household appliances across{" "}
                {businessConfig.location.city}, {businessConfig.location.state}.
              </p>
            </div>
          </div>
        </section>

        {/* Editable Business Story, Values & Experience */}
        <section className="py-14 sm:py-18 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <article className="rounded-3xl border border-slate-200 bg-surface-muted p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white mb-4">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-navy-900">Our History</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  [ADD YOUR BUSINESS HISTORY HERE — e.g., when{" "}
                  {businessConfig.name} was founded in Chennai, how your team
                  started, and your commitment to serving local households.]
                </p>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-surface-muted p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white mb-4">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-navy-900">Our Values</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  [ADD YOUR CORE VALUES HERE — e.g., clear communication,
                  honest fault diagnosis, upfront repair estimates before work
                  begins, and respectful doorstep service.]
                </p>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-surface-muted p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white mb-4">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-navy-900">
                  Service Experience
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  [ADD YOUR TEAM EXPERIENCE HERE — e.g., technician
                  background, diagnostic standards, and the appliance brands or
                  systems your team handles across Chennai.]
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* What We Service & Coverage */}
        <section className="py-14 sm:py-18 bg-surface-muted">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-7 sm:p-8">
                <h2 className="text-2xl font-bold text-navy-900 mb-4">
                  Appliances We Repair
                </h2>
                <ul className="space-y-3">
                  {applianceServices.map((service) => (
                    <li key={service.id}>
                      <Link
                        href={service.slug}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold text-navy-900 hover:border-orange-300 hover:bg-orange-50 transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <CheckCircle2
                            className="h-4 w-4 text-orange-500"
                            aria-hidden="true"
                          />
                          {service.title}
                        </span>
                        <span className="text-xs text-slate-500">
                          {service.accentLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 rounded-3xl bg-navy-900 text-white p-7 sm:p-8 space-y-5">
                <h2 className="text-2xl font-bold">
                  Chennai Service Coverage
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Our technicians provide doorstep visits across key Chennai
                  neighborhoods:
                </p>
                <div className="flex flex-wrap gap-2">
                  {businessConfig.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100"
                    >
                      <MapPin
                        className="h-3.5 w-3.5 text-orange-400"
                        aria-hidden="true"
                      />
                      {area}
                    </span>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap gap-3">
                  <Link
                    href="/book-service"
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    Book a Service
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-orange-400" aria-hidden="true" />
                    Contact Us
                  </Link>
                </div>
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
