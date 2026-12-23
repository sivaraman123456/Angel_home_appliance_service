"use client";

import { useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/config/business";
import { applianceServices } from "@/data/services";

export function ContactForm() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [appliance, setAppliance] = useState(applianceServices[0].title);
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(
    null
  );

  if (!isClient) {
    return (
      <div className="space-y-4 animate-pulse" aria-hidden="true">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-16 rounded-xl bg-slate-100" />
          <div className="h-16 rounded-xl bg-slate-100" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-16 rounded-xl bg-slate-100" />
          <div className="h-16 rounded-xl bg-slate-100" />
        </div>
        <div className="h-28 rounded-xl bg-slate-100" />
        <div className="h-11 w-40 rounded-xl bg-slate-200" />
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\D/g, "");
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your name.");
      return;
    }

    if (cleanedPhone.length !== 10) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (trimmedMessage.length < 5) {
      setError("Please describe your enquiry or appliance issue.");
      return;
    }

    const formattedMessage = [
      `Hello ${businessConfig.name},`,
      `Name: ${trimmedName}`,
      `Mobile: ${cleanedPhone}`,
      `Appliance: ${appliance}`,
      area.trim() ? `Area: ${area.trim()}` : null,
      `Message: ${trimmedMessage}`,
    ]
      .filter(Boolean)
      .join("\n");

    setPreparedWhatsAppUrl(getWhatsAppUrl(formattedMessage));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {preparedWhatsAppUrl && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5 text-sm font-medium text-emerald-900">
            <CheckCircle2
              className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>
              Your enquiry message is ready. Click below to send it directly to
              us on WhatsApp, or call {businessConfig.contact.phoneDisplay}.
            </span>
          </div>
          <a
            href={preparedWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send Enquiry on WhatsApp
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Mobile Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-appliance"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Appliance
          </label>
          <select
            id="contact-appliance"
            value={appliance}
            onChange={(e) => setAppliance(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            {applianceServices.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-area"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Chennai Area (Optional)
          </label>
          <input
            id="contact-area"
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g., Anna Nagar, Velachery"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-navy-900 mb-1.5"
        >
          Message / Issue Description *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what issue you are facing or what question you have..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors cursor-pointer"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Prepare Enquiry
      </button>
    </form>
  );
}
