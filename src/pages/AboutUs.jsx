import React, { useEffect, useRef, useState } from "react";
import {
  FaBuilding,
  FaCheckCircle,
  FaHome,
  FaMoneyBillWave,
  FaPlay,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import AboutStorySection from "../components/AboutStorySection";
import ReviewsCarousel from "../components/ReviewsCarousel";
import { aboutService } from "../service/aboutService";
import { reviewsService } from "../service/reviewsService";
import { aboutStoryContent } from "../data/aboutContent";
import { userReviewsData } from "../data/reviewsData";

const defaultIntroContent = {
  videoUrl: "https://www.youtube.com/",
  videoPreviewImage: "/house.png",
  title: "Welcome to Shree Jalaram",
  description: "Established in 2007, Shree Jalaram Estate Agency specializes in open plot advisory and facilitation for industrial, residential, and commercial developments.",
  points: [
    "Trusted by 5000+ clients",
    "RERA verified projects",
    "Expert real estate guidance in Surat",
    "Prime locations and smart investments"
  ],
  tags: [
    "Since 2007",
    "Transparent Dealings",
    "Client-first Approach"
  ]
};

const AboutUs = () => {
  const [aboutStory, setAboutStory] = useState(null);
  const [aboutLoading, setAboutLoading] = useState(true);
  const [introContent, setIntroContent] = useState(null);
  const [introLoading, setIntroLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const didInitAboutFetch = useRef(false);
  const didInitIntroFetch = useRef(false);
  const didInitReviewsFetch = useRef(false);

  useEffect(() => {
    if (didInitAboutFetch.current) {
      return;
    }
    didInitAboutFetch.current = true;

    const fetchAboutStory = async () => {
      try {
        setAboutLoading(true);
        const response = await aboutService.getStory();
        setAboutStory(response?.data ?? response ?? aboutStoryContent);
      } catch (error) {
        setAboutStory(aboutStoryContent);
        console.warn("Using fallback About content:", error);
      } finally {
        setAboutLoading(false);
      }
    };

    fetchAboutStory();
  }, []);

  useEffect(() => {
    if (didInitIntroFetch.current) {
      return;
    }
    didInitIntroFetch.current = true;

    const fetchIntro = async () => {
      try {
        setIntroLoading(true);
        const response = await aboutService.getIntro();
        setIntroContent(response?.data ?? response ?? defaultIntroContent);
      } catch (error) {
        setIntroContent(defaultIntroContent);
        console.warn("Using fallback Intro content:", error);
      } finally {
        setIntroLoading(false);
      }
    };

    fetchIntro();
  }, []);

  useEffect(() => {
    if (didInitReviewsFetch.current) {
      return;
    }

    didInitReviewsFetch.current = true;

    const fetchReviews = async () => {
      try {
        setReviewsLoading(true);
        const response = await reviewsService.getReviews();
        setReviews(response?.data ?? response ?? userReviewsData);
      } catch (error) {
        setReviews(userReviewsData);
        console.warn("Using fallback reviews:", error);
      } finally {
        setReviewsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <div className="page-shell">
      <div className="page-container max-w-5xl">
        <div className="page-header">
          <p className="page-kicker">About Our Agency</p>
          <h1 className="page-title">Shree Jalaram Estate Agency</h1>
          <p className="page-subtitle">
            Trusted real estate solutions in Surat with transparent service and
            long-term client relationships.
          </p>
        </div>

        <section className="mb-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-slate-800 sm:text-5xl">Introduction</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-2xl">
              Get to know Shree Jalaram Estate Agency and our vision in a quick overview.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            {introLoading || !introContent ? (
              <div className="h-64 animate-pulse bg-slate-100 rounded-3xl" />
            ) : (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
                <a
                  href={introContent.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-3xl border border-slate-200"
                >
                  <img
                    src={introContent.videoPreviewImage}
                    alt="Introduction video preview"
                    className="h-[280px] w-full object-cover sm:h-[340px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/10 transition group-hover:from-black/65" />
                  <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition group-hover:scale-105 sm:h-20 sm:w-20">
                    <FaPlay className="ml-1 h-6 w-6 sm:h-8 sm:w-8" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <p className="text-sm font-semibold uppercase tracking-wider text-white/85">
                      Company Introduction
                    </p>
                    <p className="mt-1 text-lg font-semibold sm:text-2xl">Watch Overview Video</p>
                  </div>
                </a>

                <div className="flex flex-col justify-center">
                  <h3 className="text-3xl font-bold leading-tight text-blue-900 sm:text-4xl">
                    {introContent.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-slate-600 sm:text-xl">
                    {introContent.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 text-base text-slate-700 sm:text-lg">
                    {introContent.points?.map((point) => (
                      <div key={point} className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3">
                        <FaCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" />
                        <p className="leading-relaxed">{point}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                    {introContent.tags?.map((tag) => (
                      <span key={tag} className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <AboutStorySection story={aboutStory} isLoading={aboutLoading} />

        <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-100 p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">Our Specialization</h2>
            <p className="mx-auto mt-3 max-w-3xl text-lg text-slate-600 sm:text-xl">
              Expertise that helps you make better real estate decisions.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {[
              {
                icon: FaBuilding,
                title: "Premium Projects",
                description: "High-value developments across prime locations.",
              },
              {
                icon: FaHome,
                title: "NA Approved Plots",
                description: "Legally verified and growth-ready residential plots.",
              },
              {
                icon: FaMoneyBillWave,
                title: "Investments",
                description: "Short-term and long-term real estate strategies.",
              },
              {
                icon: FaShieldAlt,
                title: "RERA Verified",
                description: "Safety, security, and proper documentation.",
              },
              {
                icon: FaUsers,
                title: "Client Support",
                description: "Complete after-sales assistance.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-slate-800">{item.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-14">
          <ReviewsCarousel reviews={reviews} isLoading={reviewsLoading} />
        </section>

      </div>
    </div>
  );
};

export default AboutUs;
