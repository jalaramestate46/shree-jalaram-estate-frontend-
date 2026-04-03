import Service from "./service";

class HomeService extends Service {
  getStory() {
    return this.get("/content/home");
  }
}

export const homeService = new HomeService();
