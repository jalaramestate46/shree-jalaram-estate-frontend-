import { useEffect, useRef, useState } from "react";
import HeroSection from "../components/Hero";
import AboutStorySection from "../components/AboutStorySection";
import ProjectsCategorySection from "../components/ProjectsCategorySection";
import { aboutService } from "../service/aboutService";
import { homeService } from "../service/homeService";
import { aboutStoryContent } from "../data/aboutContent";

const HomePage = () => {
  const [aboutStory, setAboutStory] = useState(null);
  const [homeStory, setHomeStory] = useState(null);
  const [aboutLoading, setAboutLoading] = useState(true);
  const didInitFetch = useRef(false);

  const fetchHomeStory = async () => {
    try {
      const response = await homeService.getStory();
      const payload = response?.data;
      const hasRenderableHome = payload && typeof payload === "object";
      setHomeStory(hasRenderableHome ? payload : null);
    } catch {
      setHomeStory(null);
    }
  };

  const fetchAboutStory = async () => {
    try {
      setAboutLoading(true);
      const response = await aboutService.getStory();
      const payload = response?.data;
      const hasRenderableStory =
        payload &&
        typeof payload === "object" &&
        typeof payload.title === "string" &&
        typeof payload.heroImage === "string";

      setAboutStory(hasRenderableStory ? payload : aboutStoryContent);
    } catch (error) {
      setAboutStory(aboutStoryContent);
      console.warn("Using fallback About content:", error);
    } finally {
      setAboutLoading(false);
    }
  };

  useEffect(() => {
    if (didInitFetch.current) {
      return;
    }

    didInitFetch.current = true;
    fetchAboutStory();
    fetchHomeStory();

    return () => {
      setAboutStory(null);
      setHomeStory(null);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f6f1]">
      <HeroSection homeStory={homeStory} />
      <section className="py-10 sm:py-12 lg:py-14">
        <AboutStorySection story={aboutStory} isLoading={aboutLoading} />
      </section>

      <ProjectsCategorySection />
      {/* <NewsletterSection /> */}
    </div>
  );
};

export default HomePage;
