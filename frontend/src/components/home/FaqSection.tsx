"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { homepageFaqs } from "@/data/faqs";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-navy-900/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-900">
            FAQs
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Common questions about booking, doorstep inspection, and appliance
            repair in Chennai.
          </p>
        </div>

        <div className="space-y-3">
          {homepageFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-orange-500 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm leading-relaxed text-slate-600 border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
