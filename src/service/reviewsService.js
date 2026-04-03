import Service from "./service";

class ReviewsService extends Service {
  getReviews() {
    return this.get("/reviews");
  }

  addReview(review) {
    return this.post("/reviews", review);
  }
}

export const reviewsService = new ReviewsService();
