import Link from "next/link";
import { ExternalLink, MessageSquarePlus, Star } from "lucide-react";
import { businessConfig } from "@/config/business";

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-20 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
            Customer Reviews
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Verified Customer Feedback
          </h2>
          <p className="mt-3 text-base text-slate-600">
            We publish only genuine, admin-approved feedback from customers we
            have served, along with our Google Business Profile review links.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-xs">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
            <Star className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-navy-900">
            Customer Reviews Will Appear Here
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Once verified customer reviews are submitted and approved by our
            team, they will be displayed in this section. You can also read or
            leave a review directly on our Google Business Profile.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={businessConfig.googleReviews.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-50 transition-colors w-full sm:w-auto"
            >
              View Google Reviews
              <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
            </a>
            <a
              href={businessConfig.googleReviews.submitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors w-full sm:w-auto"
            >
              Review Us on Google
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/reviews"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors w-full sm:w-auto"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              Share Feedback
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
