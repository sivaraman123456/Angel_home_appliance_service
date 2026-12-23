import {
  CalendarClock,
  ClipboardCheck,
  Home,
  MessageSquareCheck,
  Shield,
  Wrench,
} from "lucide-react";

const reasons = [
  {
    title: "Doorstep Inspection",
    description:
      "Technicians visit your home in Chennai to inspect the appliance on-site, saving you transport effort.",
    icon: Home,
  },
  {
    title: "Clear Diagnosis & Estimate",
    description:
      "We explain the root cause clearly and share the repair estimate before starting any repair work.",
    icon: ClipboardCheck,
  },
  {
    title: "Skilled Appliance Technicians",
    description:
      "Trained repair specialists equipped with diagnostic tools for major home appliance types.",
    icon: Wrench,
  },
  {
    title: "Flexible Booking Slots",
    description:
      "Choose a preferred date and time slot that fits your household schedule.",
    icon: CalendarClock,
  },
  {
    title: "Quality Spare Support",
    description:
      "Compatible replacement components sourced carefully to restore safe, reliable operation.",
    icon: Shield,
  },
  {
    title: "Responsive Support",
    description:
      "Direct phone and WhatsApp communication for booking updates and service enquiries.",
    icon: MessageSquareCheck,
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-16 sm:py-20 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="inline-block rounded-full bg-navy-900/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-900">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Service Built Around Transparency &amp; Care
          </h2>
          <p className="mt-3 text-base text-slate-600">
            We focus on clear communication, punctual visits, and thorough
            appliance testing for every household we serve.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 border border-slate-200 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 mb-4">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
