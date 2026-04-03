import Service from "./service";

class AboutService extends Service {
  getStory() {
    return this.get("/content/about");
  }
}

export const aboutService = new AboutService();