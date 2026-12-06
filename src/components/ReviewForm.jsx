import React, { useState } from "react";
import { FaStar, FaPaperPlane } from "react-icons/fa";
import { toast } from "react-toastify";

export default function ReviewForm({ onReviewSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    rating: 5,
    testimonial: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRatingChange = (newRating) => {
    setFormData((prev) => ({
      ...prev,
      rating: newRating,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return false;
    }
    if (!formData.phone.trim()) {
      toast.error("Please enter your phone number");
      return false;
    }
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      toast.error("Please enter a valid 10-digit phone number");
      return false;
    }
    if (!formData.testimonial.trim()) {
      toast.error("Please write your review/testimonial");
      return false;
    }
    if (formData.testimonial.length < 20) {
      toast.error("Please write at least 20 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      if (onReviewSubmit) {
        await onReviewSubmit(formData);
      }

      toast.success("Thank you! Your review has been submitted successfully!");

      setFormData({
        name: "",
        phone: "",
        rating: 5,
        testimonial: "",
      });
    } catch {
      toast.error("Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_24px_70px_rgba(38,54,36,0.06)] sm:p-9 lg:p-12">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
          Write a Testimonial
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#263624] sm:text-4xl">
          Share Your{" "}
          <span className="italic font-medium text-[#526640]">Experience</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#5b6557]">
          Help fellow buyers and investors know about your journey with Shree
          Jalaram Estate Agency.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-[#263624]">
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="mt-2 w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder-[#869081] transition focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-[#263624]">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your 10-digit number"
              className="mt-2 w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder-[#869081] transition focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-semibold text-[#263624]">Your Rating *</label>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingChange(star)}
                disabled={isSubmitting}
                aria-label={`Rate ${star} out of 5 stars`}
                className="rounded-lg p-1 transition-transform duration-200 hover:scale-110"
              >
                <FaStar
                  className={`h-7 w-7 ${
                    star <= formData.rating ? "text-amber-500" : "text-[#dce0d5]"
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 rounded-full bg-[#eef2e6] px-3 py-1 text-xs font-semibold text-[#3f5332]">
              {formData.rating} / 5 stars
            </span>
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="testimonial" className="block text-sm font-semibold text-[#263624]">
            Your Review *
          </label>
          <textarea
            id="testimonial"
            name="testimonial"
            value={formData.testimonial}
            onChange={handleChange}
            placeholder="Share your experience with us (minimum 20 characters)..."
            rows="5"
            className="mt-2 w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder-[#869081] transition focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
            disabled={isSubmitting}
          />
          {formData.testimonial.length > 0 && (
            <p className="mt-2 text-xs text-[#687064]">
              {formData.testimonial.length} characters (minimum 20 required)
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#354632] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#354632]/15 transition hover:-translate-y-0.5 hover:bg-[#263624] disabled:cursor-not-allowed disabled:opacity-55"
        >
          {isSubmitting ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Submitting...
            </>
          ) : (
            <>
              <FaPaperPlane className="h-4 w-4" />
              Submit Review
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-[#687064]">
        * All fields are required. Your honest feedback helps other families and
        investors make informed decisions.
      </p>
    </section>
  );
}
