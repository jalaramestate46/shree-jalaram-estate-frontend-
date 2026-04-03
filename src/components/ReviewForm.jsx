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
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Call the parent callback if provided
      if (onReviewSubmit) {
        await onReviewSubmit(formData);
      }

      toast.success("Thank you! Your review has been submitted successfully!");

      // Reset form
      setFormData({
        name: "",
        phone: "",
        rating: 5,
        testimonial: "",
      });
    } catch (error) {
      toast.error("Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">Share Your Experience</h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600 sm:text-xl">
          Help other clients know about your experience with Shree Jalaram Estate Agency.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-slate-800">
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              disabled={isSubmitting}
            />
          </div>

          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-800">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your 10-digit number"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Rating Field */}
        <div className="mt-6">
          <label className="block text-sm font-semibold text-slate-800">Your Rating *</label>
          <div className="mt-3 flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingChange(star)}
                disabled={isSubmitting}
                className="transition-transform duration-200 hover:scale-110"
              >
                <FaStar
                  className={`h-8 w-8 ${
                    star <= formData.rating
                      ? "text-yellow-400"
                      : "text-slate-300"
                  }`}
                />
              </button>
            ))}
            <span className="ml-3 text-sm font-semibold text-slate-600">
              {formData.rating} out of 5 stars
            </span>
          </div>
        </div>

        {/* Testimonial Field */}
        <div className="mt-6">
          <label htmlFor="testimonial" className="block text-sm font-semibold text-slate-800">
            Your Review *
          </label>
          <textarea
            id="testimonial"
            name="testimonial"
            value={formData.testimonial}
            onChange={handleChange}
            placeholder="Share your experience with us (minimum 20 characters)..."
            rows="5"
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            disabled={isSubmitting}
          />
          <div className="mt-2 text-sm text-slate-600">
            {formData.testimonial.length > 0 && (
              <p>{formData.testimonial.length} characters (minimum 20 required)</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-8 w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 text-lg font-semibold text-white shadow-md transition hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
              Submitting...
            </>
          ) : (
            <>
              <FaPaperPlane className="h-5 w-5" />
              Submit Review
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        * All fields are required. Your review helps other clients make informed decisions.
      </p>
    </section>
  );
}
