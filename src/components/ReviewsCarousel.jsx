import React, { useMemo, useState } from "react";
import { FaPause, FaPlay, FaQuoteLeft, FaStar } from "react-icons/fa";
import { FiArrowRight, FiCheckCircle, FiPhone } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function ReviewsCarousel({ reviews = [], isLoading = false }) {
  const [isPaused, setIsPaused] = useState(false);
  const loopedReviews = useMemo(() => [...reviews, ...reviews], [reviews]);

  if (isLoading) {
    return (
      <section className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-sm sm:p-10">
        <div className="mx-auto max-w-md space-y-3 text-center">
          <div className="mx-auto h-4 w-28 animate-pulse rounded bg-[#eef0e8]" />
          <div className="mx-auto h-10 w-64 animate-pulse rounded bg-[#eef0e8]" />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-56 animate-pulse rounded-2xl bg-[#f7f6f1]" />
          ))}
        </div>
      </section>
    );
  }

  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_24px_70px_rgba(38,54,36,0.06)] sm:p-9 lg:p-12">
      <div className="flex flex-col justify-between gap-6 border-b border-[#eceee5] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
            Client Voices
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#263624] sm:text-4xl lg:text-[2.6rem]">
            What Our{" "}
            <span className="italic font-medium text-[#526640]">
              Clients Say
            </span>
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-7 text-[#5b6557] sm:text-base">
            Real experiences from homeowners, plot buyers, and commercial
            investors across Surat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Resume reviews scroll" : "Pause reviews scroll"}
            className="inline-flex items-center gap-2 rounded-full border border-[#dce2d3] bg-[#f7f8f4] px-4 py-2 text-xs font-semibold text-[#354632] transition hover:border-[#9aaa7d] hover:bg-[#eef2e6]"
          >
            {isPaused ? (
              <>
                <FaPlay className="h-3 w-3" />
                Resume
              </>
            ) : (
              <>
                <FaPause className="h-3 w-3" />
                Pause
              </>
            )}
          </button>

          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 rounded-full bg-[#354632] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#263624] sm:text-sm"
          >
            Share Your Experience
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="relative mt-8 overflow-hidden">
        {/* Soft Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-10 bg-gradient-to-r from-white to-transparent sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-10 bg-gradient-to-l from-white to-transparent sm:block"
        />

        <div
          className="no-scrollbar flex w-max gap-5 animate-marquee"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {loopedReviews.map((review, index) => {
            const ratingCount = Math.min(5, Math.max(1, Number(review.rating) || 5));

            return (
              <article
                key={`${review.id || review._id || index}-${index}`}
                className="flex w-[310px] shrink-0 flex-col justify-between rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-6 transition duration-300 hover:border-[#c3ceb0] hover:bg-white hover:shadow-[0_14px_34px_rgba(38,54,36,0.08)] sm:w-[370px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1">
                      {Array.from({ length: ratingCount }).map((_, i) => (
                        <FaStar key={i} className="h-4 w-4 text-amber-500" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#eef2e6] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#405333]">
                      <FiCheckCircle className="h-3 w-3" />
                      Verified
                    </span>
                  </div>

                  <FaQuoteLeft className="mt-5 h-5 w-5 text-[#c7d99a]" />

                  <p className="mt-3 line-clamp-4 text-sm leading-7 text-[#3f4b3c] sm:text-[15px]">
                    &ldquo;{review.testimonial}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[#eceee5] pt-5">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="h-12 w-12 rounded-full border-2 border-[#718352]/40 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h4 className="truncate text-base font-semibold text-[#263624]">
                      {review.name}
                    </h4>
                    {review.phone ? (
                      <a
                        href={`tel:${review.phone}`}
                        className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#718352] transition hover:text-[#263624]"
                      >
                        <FiPhone className="h-3 w-3" />
                        {review.phone}
                      </a>
                    ) : (
                      <p className="text-xs text-[#687064]">Surat Client</p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
