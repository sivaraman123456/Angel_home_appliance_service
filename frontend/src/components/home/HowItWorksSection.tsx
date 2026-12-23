import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Wrench,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Book Online or Call",
    description:
      "Select your appliance, describe the issue, and pick a convenient date and time slot.",
    icon: CalendarCheck,
  },
  {
    step: "02",
    title: "Technician Visit",
    description:
      "Our technician arrives at your Chennai address within your chosen service window.",
    icon: ClipboardList,
  },
  {
    step: "03",
    title: "Diagnosis & Estimate",
    description:
      "We inspect the appliance, explain what needs attention, and share the estimate before repair.",
    icon: Wrench,
  },
  {
    step: "04",
    title: "Repair & Testing",
    description:
      "After your approval, we complete the repair and test the appliance for proper operation.",
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
            How Our Service Works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Simple 4-Step Repair Process
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From booking to final testing, every step is designed to be clear
            and hassle-free.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-navy-50/40 p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-2xl font-extrabold text-orange-500/80">
                    {item.step}
                  </span>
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

        <div className="mt-10 text-center">
          <Link
            href="/book-service"
            className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors"
          >
            Schedule Your Service Now
          </Link>
        </div>
      </div>
    </section>
  );
}
