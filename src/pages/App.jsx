import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiCompass, FiFileText, FiShield } from "react-icons/fi";
import HeroSection from "../components/Hero";
import AboutStorySection from "../components/AboutStorySection";
import ProjectsCategorySection from "../components/ProjectsCategorySection";
import ReviewsCarousel from "../components/ReviewsCarousel";
import LocalSeoSection from "../components/LocalSeoSection";
import { aboutService } from "../service/aboutService";
import { homeService } from "../service/homeService";
import { reviewsService } from "../service/reviewsService";
import { aboutStoryContent } from "../data/aboutContent";
import { userReviewsData } from "../data/reviewsData";

const advisoryPillars = [
  {
    index: "01",
    icon: FiShield,
    title: "RERA & Title Verification",
    description:
      "Every recommended project and open plot is vetted for clear titles, NA/NOC approvals, and regulatory compliance.",
  },
  {
    index: "02",
    icon: FiCompass,
    title: "Surat Micro-Market Mastery",
    description:
      "Deep corridor insights across Adajan, Jahangirabad, Ugat Canal Road, and Gaurav Path since 2007.",
  },
  {
    index: "03",
    icon: FiFileText,
    title: "Transparent Documentation",
    description:
      "Clear pricing breakdowns, guided site visits, and structured paperwork from booking to possession.",
  },
  {
    index: "04",
    icon: FiAward,
    title: "Long-Term Value Focus",
    description:
      "Advisory tailored for both families building a home and investors seeking durable appreciation.",
  },
];

const HomePage = () => {
  const [aboutStory, setAboutStory] = useState(null);
  const [homeStory, setHomeStory] = useState(null);
  const [aboutLoading, setAboutLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadHomeData = async () => {
      try {
        const response = await homeService.getStory();
        const payload = response?.data;
        const hasRenderableHome = payload && typeof payload === "object";
        if (isMounted) {
          setHomeStory(hasRenderableHome ? payload : null);
        }
      } catch {
        if (isMounted) {
          setHomeStory(null);
        }
      }
    };

    const loadAboutData = async () => {
      try {
        setAboutLoading(true);
        const response = await aboutService.getStory();
        const payload = response?.data;
        const hasRenderableStory =
          payload &&
          typeof payload === "object" &&
          typeof payload.title === "string" &&
          typeof payload.heroImage === "string";

        if (isMounted) {
          setAboutStory(hasRenderableStory ? payload : aboutStoryContent);
        }
      } catch (error) {
        if (isMounted) {
          setAboutStory(aboutStoryContent);
        }
        console.warn("Using fallback About content:", error);
      } finally {
        if (isMounted) {
          setAboutLoading(false);
        }
      }
    };

    const loadReviewsData = async () => {
      try {
        setReviewsLoading(true);
        const response = await reviewsService.getReviews();
        const list = response?.data ?? response;
        if (isMounted) {
          setReviews(Array.isArray(list) && list.length ? list : userReviewsData);
        }
      } catch {
        if (isMounted) {
          setReviews(userReviewsData);
        }
      } finally {
        if (isMounted) {
          setReviewsLoading(false);
        }
      }
    };

    loadAboutData();
    loadHomeData();
    loadReviewsData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f6f1]">
      <HeroSection homeStory={homeStory} />

      <section className="py-16 sm:py-20">
        <AboutStorySection story={aboutStory} isLoading={aboutLoading} />
      </section>

      <ProjectsCategorySection />

      {/* Advisory Pillars */}
      <section className="border-y border-[#e6e8df] bg-white py-16 sm:py-20">
        <div className="page-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
                Why clients trust us
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#263624] sm:text-4xl">
                Built on clarity, compliance,{" "}
                <span className="italic font-medium text-[#526640]">and local insight.</span>
              </h2>
            </div>
            <Link
              to="/aboutus"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#354632] transition hover:text-[#526640]"
            >
              Discover our full approach
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advisoryPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.index}
                  className="group relative flex flex-col rounded-2xl border border-[#e6e8df] bg-[#fbfaf7] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c3ceb0] hover:bg-white hover:shadow-lg hover:shadow-[#263624]/6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2e6] text-[#354632] transition group-hover:bg-[#354632] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif text-lg font-medium text-[#9aa588]">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#263624]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#5b6557]">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Surat Corridors & Real Estate FAQs */}
      <LocalSeoSection />

      {/* Client Voices Preview */}
      <section className="page-container py-16 sm:py-20">
        <ReviewsCarousel reviews={reviews} isLoading={reviewsLoading} />
      </section>
    </div>
  );
};

export default HomePage;
