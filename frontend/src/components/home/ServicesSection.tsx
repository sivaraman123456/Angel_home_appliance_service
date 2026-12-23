import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { applianceServices } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Appliance Repair &amp; Maintenance
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select your appliance below to view common issues we diagnose, our
            repair process, and booking options in Chennai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applianceServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-xl hover:border-orange-300 transition-all duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-navy-950/80 backdrop-blur-xs px-3 py-1 text-xs font-medium text-white">
                    {service.accentLabel}
                  </span>
                </div>

                <div className="p-6 pb-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-navy-800"
                      >
                        <Check
                          className="h-4 w-4 text-orange-500 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="m-6 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={service.slug}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-orange-600 transition-colors"
                >
                  Service Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/book-service?appliance=${service.id}`}
                  className="rounded-lg bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-orange-600 hover:bg-orange-500 hover:text-white transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
