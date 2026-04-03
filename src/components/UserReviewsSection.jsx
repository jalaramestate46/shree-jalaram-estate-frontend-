import React from "react";
import { FaStar } from "react-icons/fa";

export default function UserReviewsSection({ reviews = [], isLoading = false }) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-lg text-slate-600">Loading reviews...</p>
      </div>
    );
  }

  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">User Reviews</h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600 sm:text-xl">
          Real feedback from our satisfied clients and customers.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{review.name}</h3>
                <p className="text-sm text-slate-600">{review.email}</p>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} className="h-4 w-4 text-yellow-400" />
                ))}
              </div>
            </div>

            <h4 className="mb-3 text-base font-semibold text-slate-800">
              {review.title}
            </h4>

            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              "{review.review}"
            </p>

            <p className="text-xs text-slate-500">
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
