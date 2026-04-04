import Service from "./service";

class SearchService extends Service {
  getSettings() {
    return this.get("/content/search");
  }
}

export const searchService = new SearchService();
