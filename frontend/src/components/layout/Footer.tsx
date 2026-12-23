import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { applianceServices } from "@/data/services";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {businessConfig.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {businessConfig.tagline}. Doorstep inspection, transparent
              communication, and skilled repair support across{" "}
              {businessConfig.location.city}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {businessConfig.social.facebook && (
                <a
                  href={businessConfig.social.facebook}
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-slate-300 hover:bg-orange-500 hover:text-white transition-colors"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.25l.75-3H13v-1.5c0-.28.22-.5.5-.5Z" />
                  </svg>
                </a>
              )}
              {businessConfig.social.instagram && (
                <a
                  href={businessConfig.social.instagram}
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-slate-300 hover:bg-orange-500 hover:text-white transition-colors"
                >
                  <svg className="h-4 w-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <rect width="18" height="18" x="3" y="3" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </a>
              )}
              {businessConfig.social.youtube && (
                <a
                  href={businessConfig.social.youtube}
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-slate-300 hover:bg-orange-500 hover:text-white transition-colors"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.1V8.9L15.4 12 10 15.1Z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {applianceServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.slug}
                    className="text-slate-400 hover:text-orange-400 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/book-service"
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  Book a Service
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews"
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Business Details
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-orange-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{businessConfig.location.addressPlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 text-orange-500 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={businessConfig.contact.phoneHref}
                  className="hover:text-orange-400 transition-colors"
                >
                  {businessConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 text-orange-500 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={businessConfig.contact.emailHref}
                  className="hover:text-orange-400 transition-colors break-all"
                >
                  {businessConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="h-4 w-4 text-orange-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{businessConfig.hours.display}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-navy-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} {businessConfig.name}. All rights reserved.
          </p>
          <p>
            Serving {businessConfig.location.city},{" "}
            {businessConfig.location.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
