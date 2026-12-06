import React from "react";
import { FaStar } from "react-icons/fa";

export default function UserReviewsSection({ reviews = [], isLoading = false }) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-base text-[#5b6557]">Loading reviews...</p>
      </div>
    );
  }

  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="mt-14 rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_24px_70px_rgba(38,54,36,0.06)] sm:p-9 lg:p-12">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
          Verified Feedback
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#263624] sm:text-4xl">
          User Reviews
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#5b6557]">
          Real feedback from our satisfied clients and property investors.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-6 transition hover:border-[#c3ceb0] hover:bg-white hover:shadow-md"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-[#263624]">{review.name}</h3>
                <p className="text-xs text-[#687064]">{review.email}</p>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} className="h-4 w-4 text-amber-500" />
                ))}
              </div>
            </div>

            <h4 className="mb-2.5 text-base font-semibold text-[#354632]">
              {review.title}
            </h4>

            <p className="mb-4 text-sm leading-relaxed text-[#4b5648]">
              &ldquo;{review.review}&rdquo;
            </p>

            <p className="text-xs font-medium text-[#718352]">
              {new Date(review.date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
