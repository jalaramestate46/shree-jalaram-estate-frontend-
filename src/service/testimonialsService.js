import Service from "./service";

class TestimonialsService extends Service {
  getTestimonials() {
    return this.get("/content/testimonials");
  }
}

export const testimonialsService = new TestimonialsService();
