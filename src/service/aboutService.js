import Service from "./service";

class AboutService extends Service {
  getStory() {
    return this.get("/content/about");
  }
  getIntro() {
    return this.get("/content/introduction");
  }
}

export const aboutService = new AboutService();