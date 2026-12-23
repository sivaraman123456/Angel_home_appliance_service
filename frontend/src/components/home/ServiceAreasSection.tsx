import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { businessConfig } from "@/config/business";

export function ServiceAreasSection() {
  return (
    <section
      id="service-areas"
      className="py-16 sm:py-20 bg-navy-900 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block rounded-full bg-orange-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-300">
              Chennai Coverage
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Service Areas in Chennai
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              We provide doorstep appliance repair across{" "}
              {businessConfig.location.city}, {businessConfig.location.state}.
              Check if your locality is listed or call us to confirm technician
              availability for your pincode.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book-service"
                className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
              >
                Book in Your Area
              </Link>
              <a
                href={businessConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-orange-400" aria-hidden="true" />
                Check Availability
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white/10 p-6 sm:p-8 ring-1 ring-white/15">
              <div className="flex flex-wrap gap-2.5">
                {businessConfig.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-navy-950/70 px-3.5 py-2 text-sm font-medium text-slate-100 ring-1 ring-white/10"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 text-orange-400 shrink-0"
                      aria-hidden="true"
                    />
                    {area}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-slate-400">
                {businessConfig.serviceAreaPlaceholderNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
