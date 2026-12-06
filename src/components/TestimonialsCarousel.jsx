import React, { useMemo, useState } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { FiCheckCircle, FiPhone } from "react-icons/fi";

export default function TestimonialsCarousel({ testimonials = [], isLoading = false }) {
  const [isPaused, setIsPaused] = useState(false);
  const loopedTestimonials = useMemo(() => [...testimonials, ...testimonials], [testimonials]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-base text-[#5b6557]">Loading testimonials...</p>
      </div>
    );
  }

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="relative mt-14 overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_24px_70px_rgba(38,54,36,0.06)] sm:p-9 lg:p-12">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
          Client Stories
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#263624] sm:text-4xl">
          What Our Clients Say
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#5b6557]">
          Real experiences from our valued clients across Surat.
        </p>
      </div>

      <div className="relative mt-8 overflow-hidden">
        <div
          className="no-scrollbar flex w-max gap-5 animate-marquee"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {loopedTestimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.id || index}-${index}`}
              className="flex w-[310px] shrink-0 flex-col justify-between rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-6 transition hover:border-[#c3ceb0] hover:bg-white hover:shadow-md sm:w-[370px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                      <FaStar key={i} className="h-4 w-4 text-amber-500" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eef2e6] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#405333]">
                    <FiCheckCircle className="h-3 w-3" />
                    Verified
                  </span>
                </div>

                <FaQuoteLeft className="mt-5 h-5 w-5 text-[#c7d99a]" />

                <p className="mt-3 line-clamp-4 text-sm leading-7 text-[#3f4b3c]">
                  &ldquo;{testimonial.testimonial}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#eceee5] pt-5">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full border-2 border-[#718352]/40 object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-base font-semibold text-[#263624]">
                    {testimonial.name}
                  </h4>
                  <a
                    href={`tel:${testimonial.phone}`}
                    className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#718352] transition hover:text-[#263624]"
                  >
                    <FiPhone className="h-3 w-3" />
                    {testimonial.phone}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
