import React, { useEffect, useState } from "react";
import ReviewForm from "../components/ReviewForm";
import ReviewsCarousel from "../components/ReviewsCarousel";
import { reviewsService } from "../service/reviewsService";
import { userReviewsData } from "../data/reviewsData";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const loadReviews = async () => {
      try {
        const response = await reviewsService.getReviews();
        const payload = response?.data ?? response;
        if (mounted) {
          setReviews(Array.isArray(payload) && payload.length ? payload : userReviewsData);
        }
      } catch {
        if (mounted) {
          setReviews(userReviewsData);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };
    loadReviews();
    return () => {
      mounted = false;
    };
  }, []);

  const handleReviewSubmit = async (reviewData) => {
    await reviewsService.addReview(reviewData);
    try {
      const refreshed = await reviewsService.getReviews();
      const payload = refreshed?.data ?? refreshed;
      if (Array.isArray(payload) && payload.length) {
        setReviews(payload);
      }
    } catch {
      // Keep current list if refresh fails
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f6f1] pb-20">
      <section className="relative isolate overflow-hidden bg-[#1e2c1d] py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"
        />
        <div className="page-container relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9e3c2]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b8ce79]" />
            Client Voices · Surat
          </span>
          <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Client Reviews &amp;{" "}
            <span className="italic font-medium text-[#c7d99a]">Testimonials</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            Honest feedback from families, landowners, and investors who partnered
            with Shree Jalaram Estate Agency.
          </p>
        </div>
      </section>

      <div className="page-container space-y-12 pt-12 sm:space-y-16 sm:pt-16">
        <ReviewsCarousel reviews={reviews} isLoading={loading} />
        <ReviewForm onReviewSubmit={handleReviewSubmit} />
      </div>
    </main>
  );
}
