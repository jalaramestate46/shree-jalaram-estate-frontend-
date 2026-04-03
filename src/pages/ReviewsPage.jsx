import React from "react";
import ReviewForm from "../components/ReviewForm";
import { reviewsService } from "../service/reviewsService";

export default function ReviewsPage() {
  const handleReviewSubmit = async (reviewData) => {
    await reviewsService.addReview(reviewData);
  };

  return (
    <div className="page-shell">
      <div className="page-container max-w-5xl">
        <div className="page-header">
          <p className="page-kicker">Client Voices</p>
          <h1 className="page-title">Reviews</h1>
          <p className="page-subtitle">
            Honest feedback from our clients and a quick form to share your own experience.
          </p>
        </div>

        <section className="mt-8 border-t border-slate-200 pt-12">
          <ReviewForm onReviewSubmit={handleReviewSubmit} />
        </section>
      </div>
    </div>
  );
}
