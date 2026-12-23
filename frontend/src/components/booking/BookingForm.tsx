"use client";

import { useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { applianceServices, getServiceById } from "@/data/services";

const emptySubscribe = () => () => {};

const ALLOWED_APPLIANCE_TITLES = [
  "AC Repair and Service",
  "Washing Machine Repair",
  "Refrigerator Repair",
  "Microwave Oven Repair",
  "Water Purifier Service",
] as const;

const TIME_SLOTS = [
  "08:00 AM - 11:00 AM",
  "11:00 AM - 02:00 PM",
  "02:00 PM - 05:00 PM",
  "05:00 PM - 08:00 PM",
] as const;

function getTodayLocalIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const bookingFormSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)"),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  applianceType: z.enum(ALLOWED_APPLIANCE_TITLES, {
    message: "Please select an appliance service",
  }),
  applianceBrand: z.string().trim().max(60).optional().or(z.literal("")),
  problemDescription: z
    .string()
    .trim()
    .min(10, "Please describe the issue in at least 10 characters")
    .max(1000, "Description is too long"),
  address: z
    .string()
    .trim()
    .min(8, "Please enter your full door/street address")
    .max(300, "Address is too long"),
  area: z.string().trim().min(2, "Please enter your Chennai area"),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date")
    .refine(
      (val) => val >= getTodayLocalIso(),
      "Preferred date cannot be in the past"
    ),
  preferredTimeSlot: z.enum(TIME_SLOTS, {
    message: "Please select a preferred time slot",
  }),
  consentAccepted: z.boolean().refine((val) => val === true, {
    message: "Please confirm your booking request to proceed",
  }),
  whatsappConsent: z.boolean(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

interface BookingSuccessData {
  bookingId: string;
  customerName: string;
  applianceType: string;
  preferredDate: string;
  preferredTimeSlot: string;
  whatsappConsent: boolean;
  whatsappNotification: {
    status: "pending" | "sent" | "delivered" | "read" | "failed" | "skipped";
    messageId?: string;
  };
}

interface BookingFormProps {
  initialApplianceId?: string;
}

export function BookingForm({ initialApplianceId }: BookingFormProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const matchedService = initialApplianceId
    ? getServiceById(initialApplianceId)
    : undefined;
  const defaultAppliance =
    (matchedService?.title as (typeof ALLOWED_APPLIANCE_TITLES)[number]) ??
    ALLOWED_APPLIANCE_TITLES[0];

  const [idempotencyKey, setIdempotencyKey] = useState(() =>
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingSuccessData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      customerName: "",
      mobile: "",
      email: "",
      applianceType: defaultAppliance,
      applianceBrand: "",
      problemDescription: "",
      address: "",
      area: businessConfig.serviceAreas[0] ?? "",
      pincode: "",
      preferredDate: getTodayLocalIso(),
      preferredTimeSlot: TIME_SLOTS[0],
      consentAccepted: false,
      whatsappConsent: false,
    },
  });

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
        <div className="h-12 w-48 rounded-xl bg-slate-200" />
      </div>
    );
  }

  async function onSubmit(values: BookingFormValues) {
    setServerError(null);
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

    try {
      const response = await fetch(`${apiBase}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          ...values,
          idempotencyKey,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        data?: BookingSuccessData;
      } | null;

      if (!response.ok || !payload?.success || !payload.data?.bookingId) {
        setServerError(
          payload?.message ??
            "Unable to save your booking right now. Please try again or call us."
        );
        return;
      }

      setConfirmedBooking(payload.data);
    } catch {
      setServerError(
        "Could not reach the booking server. Please check your connection or call us directly."
      );
    }
  }

  function handleBookAnother() {
    setConfirmedBooking(null);
    setServerError(null);
    setIdempotencyKey(
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`
    );
    reset();
  }

  if (confirmedBooking) {
    const waStatus = confirmedBooking.whatsappNotification.status;
    return (
      <div
        role="status"
        className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-navy-900">
              Booking Confirmed
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Thank you, {confirmedBooking.customerName}. Your service request
              has been saved.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-emerald-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Booking Reference ID
            </div>
            <div className="mt-1 text-lg font-extrabold text-orange-600 font-mono">
              {confirmedBooking.bookingId}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Appliance Service
            </div>
            <div className="mt-1 font-semibold text-navy-900">
              {confirmedBooking.applianceType}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Preferred Date
            </div>
            <div className="mt-1 font-semibold text-navy-900">
              {confirmedBooking.preferredDate}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Preferred Time Slot
            </div>
            <div className="mt-1 font-semibold text-navy-900">
              {confirmedBooking.preferredTimeSlot}
            </div>
          </div>
        </div>

        {/* WhatsApp Notification Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm flex items-start gap-3">
          <MessageCircle
            className="h-5 w-5 text-[#25D366] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            {waStatus === "sent" ||
            waStatus === "delivered" ||
            waStatus === "read" ? (
              <p className="text-navy-900 font-medium">
                A WhatsApp booking confirmation has been sent to your registered
                number.
              </p>
            ) : waStatus === "failed" ? (
              <p className="text-amber-800 font-medium">
                Your booking is confirmed, though automatic WhatsApp delivery
                could not be completed right now. Please save your Booking ID
                above.
              </p>
            ) : (
              <p className="text-slate-600">
                WhatsApp notifications were not requested for this booking.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={handleBookAnother}
            className="rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors cursor-pointer"
          >
            Book Another Service
          </button>
          <a
            href={businessConfig.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-50 transition-colors"
          >
            <Phone className="h-4 w-4 text-orange-500" aria-hidden="true" />
            Call {businessConfig.contact.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  const todayMin = getTodayLocalIso();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="customerName"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Customer Name *
          </label>
          <input
            id="customerName"
            type="text"
            placeholder="Enter your full name"
            {...register("customerName")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-red-600">
              {errors.customerName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Indian Mobile Number *
          </label>
          <input
            id="mobile"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile (e.g. 9876543210)"
            {...register("mobile")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Email (Optional)
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="applianceType"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Appliance Type *
          </label>
          <select
            id="applianceType"
            {...register("applianceType")}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            {applianceServices.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.applianceType && (
            <p className="mt-1 text-xs text-red-600">
              {errors.applianceType.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="applianceBrand"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Appliance Brand (Optional)
          </label>
          <input
            id="applianceBrand"
            type="text"
            placeholder="e.g. LG, Samsung, Whirlpool, Kent"
            {...register("applianceBrand")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="area"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Chennai Area *
          </label>
          <input
            id="area"
            type="text"
            list="chennai-areas"
            placeholder="e.g. Anna Nagar, Velachery"
            {...register("area")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          <datalist id="chennai-areas">
            {businessConfig.serviceAreas.map((area) => (
              <option key={area} value={area} />
            ))}
          </datalist>
          {errors.area && (
            <p className="mt-1 text-xs text-red-600">{errors.area.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="address"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Service Address *
          </label>
          <input
            id="address"
            type="text"
            placeholder="Door No., Street Name, Landmark"
            {...register("address")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          {errors.address && (
            <p className="mt-1 text-xs text-red-600">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="pincode"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Pincode *
          </label>
          <input
            id="pincode"
            type="text"
            inputMode="numeric"
            placeholder="600040"
            {...register("pincode")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          {errors.pincode && (
            <p className="mt-1 text-xs text-red-600">
              {errors.pincode.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="preferredDate"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Preferred Service Date *
          </label>
          <input
            id="preferredDate"
            type="date"
            min={todayMin}
            {...register("preferredDate")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-600">
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="preferredTimeSlot"
            className="block text-sm font-medium text-navy-900 mb-1.5"
          >
            Preferred Time Slot *
          </label>
          <select
            id="preferredTimeSlot"
            {...register("preferredTimeSlot")}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTimeSlot && (
            <p className="mt-1 text-xs text-red-600">
              {errors.preferredTimeSlot.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="problemDescription"
          className="block text-sm font-medium text-navy-900 mb-1.5"
        >
          Problem Description *
        </label>
        <textarea
          id="problemDescription"
          rows={3}
          placeholder="Briefly describe the issue (e.g., AC not cooling, washing machine not draining)..."
          {...register("problemDescription")}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        {errors.problemDescription && (
          <p className="mt-1 text-xs text-red-600">
            {errors.problemDescription.message}
          </p>
        )}
      </div>

      {/* Consent Checkboxes */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-surface-muted p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("consentAccepted")}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
          />
          <span className="text-sm text-navy-900">
            I confirm the details above and request a technician visit from{" "}
            <strong>{businessConfig.name}</strong>. *
          </span>
        </label>
        {errors.consentAccepted && (
          <p className="text-xs text-red-600">
            {errors.consentAccepted.message}
          </p>
        )}

        <label className="flex items-start gap-3 cursor-pointer pt-1 border-t border-slate-200">
          <input
            type="checkbox"
            {...register("whatsappConsent")}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-[#25D366] focus:ring-[#25D366]"
          />
          <span className="text-sm text-slate-700">
            Send me an automatic booking confirmation on{" "}
            <strong>WhatsApp</strong> at my registered mobile number (optional).
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Submitting Booking...
          </>
        ) : (
          <>
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            Confirm Service Booking
          </>
        )}
      </button>
    </form>
  );
}
