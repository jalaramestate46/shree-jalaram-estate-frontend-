import React, { useMemo, useState } from "react";
import { FaStar } from "react-icons/fa";

export default function ReviewsCarousel({ reviews = [], isLoading = false }) {
  const [isPaused, setIsPaused] = useState(false);
  const loopedReviews = useMemo(() => [...reviews, ...reviews], [reviews]);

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
        <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">What Our Clients Say</h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600 sm:text-xl">
          Real experiences from our valued clients.
        </p>
      </div>

      <div className="relative mt-8 overflow-hidden">
        <div
          className="no-scrollbar flex min-w-full gap-6 animate-scroll"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {loopedReviews.map((review, index) => (
            <div
              key={`${review.id || review._id || index}-${index}`}
              className="flex-shrink-0 w-full sm:w-96 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} className="h-5 w-5 text-yellow-400" />
                ))}
              </div>

              <p className="mt-4 line-clamp-4 text-base leading-relaxed text-slate-700">
                "{review.testimonial}"
              </p>

              <div className="mt-6 flex items-center gap-4 border-t border-slate-200 pt-6">
                <img
                  src={review.image}
                  alt={review.name}
                  className="h-16 w-16 rounded-full border-2 border-blue-600 object-cover"
                />

                <div className="flex-1">
                  <h4 className="text-lg font-bold text-slate-800">{review.name}</h4>
                  <a
                    href={`tel:${review.phone}`}
                    className="text-sm text-blue-600 transition hover:text-blue-700"
                  >
                    {review.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
