import React, { useEffect, useState, useRef } from "react";
import { FaStar } from "react-icons/fa";

export default function TestimonialsCarousel({ testimonials = [], isLoading = false }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!testimonials || testimonials.length === 0 || isLoading) return;

    const container = containerRef.current;
    if (!container) return;

    let animationId;
    const scrollSpeed = 0.5;

    const scroll = () => {
      if (!isPaused) {
        setScrollPosition((prev) => {
          const maxScroll = container.scrollWidth - container.clientWidth;
          const newPosition = prev + scrollSpeed;

          // Loop back to start when reaching the end
          if (newPosition > maxScroll) {
            return 0;
          }
          return newPosition;
        });
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationId);
  }, [testimonials, isLoading, isPaused]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-lg text-slate-600">Loading testimonials...</p>
      </div>
    );
  }

  if (!testimonials || testimonials.length === 0) {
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

      <div
        ref={containerRef}
        className="no-scrollbar mt-8 flex gap-6 overflow-x-auto scroll-smooth"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="flex-shrink-0 w-full sm:w-96 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-md"
          >
            {/* Stars */}
            <div className="flex gap-1">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <FaStar key={i} className="h-5 w-5 text-yellow-400" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="mt-4 line-clamp-4 text-base leading-relaxed text-slate-700">
              "{testimonial.testimonial}"
            </p>

            {/* Client Info */}
            <div className="mt-6 flex items-center gap-4 border-t border-slate-200 pt-6">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="h-16 w-16 rounded-full border-2 border-blue-600 object-cover"
              />

              <div className="flex-1">
                <h4 className="text-lg font-bold text-slate-800">{testimonial.name}</h4>
                <a
                  href={`tel:${testimonial.phone}`}
                  className="text-sm text-blue-600 transition hover:text-blue-700"
                >
                  {testimonial.phone}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
