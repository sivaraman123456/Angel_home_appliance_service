import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { businessConfig } from "@/config/business";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { BookingForm } from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book Service",
  description: `Book doorstep repair for AC, washing machine, refrigerator, microwave oven, or water purifier in Chennai with ${businessConfig.name}.`,
  alternates: {
    canonical: `${businessConfig.seo.siteUrl}/book-service`,
  },
};

interface BookServicePageProps {
  searchParams: Promise<{ appliance?: string }>;
}

async function BookingFormWrapper({
  searchParams,
}: {
  searchParams: Promise<{ appliance?: string }>;
}) {
  const params = await searchParams;
  return <BookingForm initialApplianceId={params.appliance} />;
}

export default function BookServicePage({
  searchParams,
}: BookServicePageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-surface-muted">
        <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-orange-300 ring-1 ring-white/15">
                Doorstep Visit • Chennai
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Book Appliance Repair Service
              </h1>
              <p className="text-base text-slate-200">
                Fill in your appliance details and preferred visit slot. You can
                also opt in to receive an instant booking confirmation on
                WhatsApp.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <Suspense
                  fallback={
                    <div className="h-64 rounded-2xl bg-slate-100 animate-pulse" />
                  }
                >
                  <BookingFormWrapper searchParams={searchParams} />
                </Suspense>
              </div>

              <aside className="lg:col-span-4 space-y-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                  <h2 className="text-lg font-bold text-navy-900">
                    Booking Information
                  </h2>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <Clock
                      className="h-5 w-5 text-orange-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-semibold text-navy-900">
                        Working Hours
                      </div>
                      <div>{businessConfig.hours.display}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <MapPin
                      className="h-5 w-5 text-orange-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-semibold text-navy-900">
                        Service Coverage
                      </div>
                      <div>{businessConfig.serviceAreas.join(", ")}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <ShieldCheck
                      className="h-5 w-5 text-orange-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-semibold text-navy-900">
                        Upfront Estimate
                      </div>
                      <div>
                        Our technician inspects the appliance and shares the
                        estimate before proceeding with repair.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl bg-navy-900 text-white p-6 space-y-3">
                  <h3 className="text-base font-bold">Need Urgent Help?</h3>
                  <p className="text-xs text-slate-300">
                    Call us directly for same-day slot availability in Chennai.
                  </p>
                  <a
                    href={businessConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {businessConfig.contact.phoneDisplay}
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
