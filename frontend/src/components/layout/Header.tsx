"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  Phone,
  Wrench,
  X,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { applianceServices } from "@/data/services";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Info Bar */}
      <div className="bg-navy-950 text-slate-200 text-xs hidden md:block">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
              {businessConfig.location.city}, {businessConfig.location.state}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
              Hours: {businessConfig.hours.display}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={businessConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors font-medium"
            >
              <Phone className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
              {businessConfig.contact.phoneDisplay}
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={businessConfig.contact.emailHref}
              className="hover:text-orange-400 transition-colors"
            >
              {businessConfig.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-18 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white shadow-sm group-hover:bg-orange-500 transition-colors">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-tight text-navy-900 leading-tight">
                {businessConfig.name}
              </span>
              <span className="text-[11px] font-medium text-slate-500 leading-tight">
                Chennai Appliance Care
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            <Link
              href="/"
              className="px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-orange-600 rounded-lg hover:bg-navy-50 transition-colors"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-orange-600 rounded-lg hover:bg-navy-50 transition-colors cursor-pointer"
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-2 w-72">
                  <div className="rounded-2xl bg-white p-2 shadow-xl ring-1 ring-slate-200">
                    {applianceServices.map((service) => (
                      <Link
                        key={service.id}
                        href={service.slug}
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-xl px-3.5 py-2.5 text-sm text-navy-900 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                      >
                        <div className="font-semibold">{service.title}</div>
                        <div className="text-xs text-slate-500">
                          {service.accentLabel}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-orange-600 rounded-lg hover:bg-navy-50 transition-colors"
            >
              About
            </Link>
            <Link
              href="/#service-areas"
              className="px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-orange-600 rounded-lg hover:bg-navy-50 transition-colors"
            >
              Service Areas
            </Link>
            <Link
              href="/#reviews"
              className="px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-orange-600 rounded-lg hover:bg-navy-50 transition-colors"
            >
              Reviews
            </Link>
            <Link
              href="/contact"
              className="px-3.5 py-2 text-sm font-medium text-navy-900 hover:text-orange-600 rounded-lg hover:bg-navy-50 transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={businessConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:border-navy-900 hover:bg-navy-50 transition-colors"
            >
              <Phone className="h-4 w-4 text-orange-500" aria-hidden="true" />
              Call Now
            </a>
            <Link
              href="/book-service"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Service
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-navy-900 hover:bg-navy-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-base font-medium text-navy-900 hover:bg-navy-50"
            >
              Home
            </Link>
            <div className="px-3.5 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Our Services
            </div>
            {applianceServices.map((service) => (
              <Link
                key={service.id}
                href={service.slug}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-navy-800 hover:bg-orange-50 hover:text-orange-600"
              >
                {service.title}
              </Link>
            ))}
            <div className="my-2 border-t border-slate-100" />
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-base font-medium text-navy-900 hover:bg-navy-50"
            >
              About Us
            </Link>
            <Link
              href="/#service-areas"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-base font-medium text-navy-900 hover:bg-navy-50"
            >
              Service Areas
            </Link>
            <Link
              href="/#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-base font-medium text-navy-900 hover:bg-navy-50"
            >
              Reviews
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-base font-medium text-navy-900 hover:bg-navy-50"
            >
              Contact Us
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={businessConfig.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900"
            >
              <Phone className="h-4 w-4 text-orange-500" aria-hidden="true" />
              Call Now
            </a>
            <Link
              href="/book-service"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Service
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
