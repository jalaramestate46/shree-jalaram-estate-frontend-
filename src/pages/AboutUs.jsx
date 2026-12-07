import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaCheckCircle,
  FaHome,
  FaMoneyBillWave,
  FaPlay,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiExternalLink, FiX } from "react-icons/fi";
import AboutStorySection from "../components/AboutStorySection";
import ProgressReportSection from "../components/ProgressReportSection";
import ReviewsCarousel from "../components/ReviewsCarousel";
import { aboutService } from "../service/aboutService";
import { reviewsService } from "../service/reviewsService";
import { aboutStoryContent } from "../data/aboutContent";
import { userReviewsData } from "../data/reviewsData";
import { parseVideoMedia } from "../utils/media";

const defaultIntroContent = {
  videoUrl: "https://www.youtube.com/",
  videoPreviewImage: "/house.png",
  title: "Welcome to Shree Jalaram",
  description:
    "Established in 2007, Shree Jalaram Estate Agency specializes in open plot advisory and facilitation for industrial, residential, and commercial developments.",
  points: [
    "Trusted by 5,000+ clients",
    "RERA verified projects",
    "Expert real estate guidance in Surat",
    "Prime locations and smart investments",
  ],
  tags: ["Since 2007", "Transparent Dealings", "Client-first Approach"],
};

const specializations = [
  {
    index: "01",
    icon: FaBuilding,
    badge: "Prime Corridors",
    title: "Premium Projects",
    description:
      "Curated residential and commercial developments across Surat's highest-demand growth neighborhoods.",
  },
  {
    index: "02",
    icon: FaHome,
    badge: "Clear Title",
    title: "NA Approved Plots",
    description:
      "Legally verified, demarcation-ready residential and industrial plots with strong future appreciation.",
  },
  {
    index: "03",
    icon: FaMoneyBillWave,
    badge: "Strategic ROI",
    title: "Smart Investments",
    description:
      "Short-term and long-term real estate allocation strategies tailored to your capital goals.",
  },
  {
    index: "04",
    icon: FaShieldAlt,
    badge: "100% Compliant",
    title: "RERA Verified",
    description:
      "Rigorous due diligence on permissions, clear titles, and regulatory compliance for complete peace of mind.",
  },
  {
    index: "05",
    icon: FaUsers,
    badge: "End-to-End Care",
    title: "Client Support",
    description:
      "Dedicated guidance from site discovery and documentation through possession and after-sales care.",
  },
];

const AboutUs = () => {
  const [aboutStory, setAboutStory] = useState(null);
  const [aboutLoading, setAboutLoading] = useState(true);
  const [introContent, setIntroContent] = useState(null);
  const [introLoading, setIntroLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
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
        const payload = response?.data ?? response;
        setReviews(Array.isArray(payload) && payload.length ? payload : userReviewsData);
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
    <main className="min-h-screen bg-[#f7f6f1]">
      {/* Architectural Agency Hero */}
      <section className="relative isolate overflow-hidden bg-[#1e2c1d]">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-16 h-[24rem] w-[24rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#4e6742]/25 blur-[90px]"
        />

        <div className="page-container relative z-10 max-w-7xl py-14 sm:py-20 lg:py-24">
          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9e3c2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b8ce79]" />
                About our agency · Surat
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Shree Jalaram
                <br />
                <span className="font-serif italic font-medium text-[#c7d99a]">
                  Estate Agency
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                Trusted real estate guidance, rooted in Surat&apos;s growth
                corridors and built around transparent, long-term client
                relationships.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
                  Established in 2007
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90">
                  Serving Surat &amp; South Gujarat
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#c7d99a] sm:text-3xl">
                  18+
                </p>
                <p className="mt-1 text-xs leading-4 text-white/70">Years since 2007</p>
              </div>
              <div className="border-x border-white/10 px-3">
                <p className="font-serif text-2xl font-semibold text-[#c7d99a] sm:text-3xl">
                  5K+
                </p>
                <p className="mt-1 text-xs leading-4 text-white/70">Clients advised</p>
              </div>
              <div className="pl-2">
                <p className="font-serif text-2xl font-semibold text-[#c7d99a] sm:text-3xl">
                  100%
                </p>
                <p className="mt-1 text-xs leading-4 text-white/70">Verified focus</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-16 py-16 sm:space-y-20 sm:py-20">
        {/* Closer Introduction */}
        <section className="page-container">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718352]">
                A closer introduction
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#263624] sm:text-4xl">
                Property is personal.{" "}
                <span className="italic font-medium text-[#526640]">
                  So is how we serve.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#5b6557] sm:text-base">
              Get to know the people, values, and track record behind Shree
              Jalaram Estate Agency.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white shadow-[0_24px_70px_rgba(38,54,36,0.06)]">
            {introLoading || !introContent ? (
              <div className="grid animate-pulse grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-2">
                <div className="h-[300px] rounded-3xl bg-[#eef0eb] sm:h-[380px]" />
                <div className="space-y-4 py-2">
                  <div className="h-4 w-36 rounded bg-[#eef0eb]" />
                  <div className="h-10 w-4/5 rounded bg-[#eef0eb]" />
                  <div className="h-24 rounded bg-[#f2f3ef]" />
                  <div className="h-12 rounded bg-[#f2f3ef]" />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
                {(() => {
                  const parsedIntroVideo = parseVideoMedia(introContent.videoUrl);
                  const canPlayInModal = parsedIntroVideo.type === "video" || parsedIntroVideo.type === "iframe";

                  return (
                    <button
                      type="button"
                      onClick={() => {
                        if (canPlayInModal) {
                          setVideoModalOpen(true);
                        } else if (introContent.videoUrl) {
                          window.open(introContent.videoUrl, "_blank", "noopener,noreferrer");
                        }
                      }}
                      aria-label="Watch the Shree Jalaram company introduction"
                      className="group relative block min-h-[290px] w-full overflow-hidden rounded-3xl bg-[#e8ebe2] text-left sm:min-h-[390px]"
                    >
                      <img
                        src={introContent.videoPreviewImage || "/house.png"}
                        onError={(e) => {
                          e.currentTarget.src = "/house.png";
                        }}
                        alt="Shree Jalaram Estate Agency introduction"
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#152014]/85 via-[#152014]/15 to-transparent" />
                      <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#182419]/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#a6c85c]" />
                        Agency Film
                      </span>
                      <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#263624] shadow-2xl transition duration-300 group-hover:scale-110 group-hover:bg-[#a6c85c] sm:h-20 sm:w-20">
                        <FaPlay className="ml-1 h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c7d99a]">
                          Our story in Surat
                        </p>
                        <p className="mt-1 font-serif text-xl font-medium sm:text-2xl">
                          Meet your local property advisors
                        </p>
                      </div>
                    </button>
                  );
                })()}

                <div className="flex flex-col justify-center">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718352]">
                    Trusted experience, thoughtful advice
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#263624] sm:text-4xl">
                    {introContent.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#5b6557] sm:text-[1.0625rem]">
                    {introContent.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {introContent.points?.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 rounded-2xl border border-[#ebede4] bg-[#f7f6f1] px-4 py-3 text-sm font-medium leading-6 text-[#33402f]"
                      >
                        <FaCheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#688045]" />
                        <p>{point}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {introContent.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#dce4cd] bg-[#f4f7ee] px-3.5 py-1.5 text-xs font-semibold text-[#3f5332]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* About Story Section */}
        <AboutStorySection story={aboutStory} isLoading={aboutLoading} />

        {/* 2015–2026 Scroll-Animated Progress Report */}
        <ProgressReportSection />

        {/* Our Specialization - Architectural 3x2 Showcase */}
        <section className="page-container">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_24px_70px_rgba(38,54,36,0.06)] sm:p-9 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#eef2e6]/70 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-4 border-b border-[#eceee5] pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
                  What we do best
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#263624] sm:text-4xl lg:text-[2.6rem]">
                  Our{" "}
                  <span className="italic font-medium text-[#526640]">
                    Specialization
                  </span>
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-7 text-[#5b6557] sm:text-base">
                Clear advice, legal rigor, and deep local expertise for every
                stage of your residential, plotted, or commercial journey.
              </p>
            </div>

            <div className="relative mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {specializations.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="group flex flex-col justify-between rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c3ceb0] hover:bg-white hover:shadow-[0_18px_40px_rgba(38,54,36,0.09)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef2e6] text-[#354632] transition duration-300 group-hover:bg-[#354632] group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-serif text-lg font-medium text-[#9aa588]">
                          {item.index}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-semibold leading-snug text-[#263624]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-6 text-[#5b6557]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#eceee5] pt-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2e6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#405333]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#718352]" />
                        {item.badge}
                      </span>
                    </div>
                  </article>
                );
              })}

              {/* 6th Balanced Action Card */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#263624] p-6 text-white shadow-lg shadow-[#263624]/15">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c7d99a]">
                    Personal Advisory
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-white">
                    Looking for tailored property advice?
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-white/75">
                    Speak directly with our Surat specialists for site visits,
                    plot verification, or investment planning.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                  <Link
                    to="/contactus"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#c7d99a] transition hover:text-white"
                  >
                    Book Free Consultation
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/search"
                    aria-label="Search properties"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#a6c85c] hover:text-[#182419]"
                  >
                    <FiArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Voices Carousel */}
        <section className="page-container">
          <ReviewsCarousel reviews={reviews} isLoading={reviewsLoading} />
        </section>
      </div>

      {/* Inline Video Modal Player */}
      {videoModalOpen && introContent?.videoUrl && (() => {
        const media = parseVideoMedia(introContent.videoUrl);
        return (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setVideoModalOpen(false)}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#111912] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
                <p className="text-sm font-semibold">{introContent.title || "Shree Jalaram Estate Agency"}</p>
                <div className="flex items-center gap-3">
                  <a
                    href={media.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c7d99a] hover:underline"
                  >
                    Open Source <FiExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(false)}
                    aria-label="Close video player"
                    className="rounded-lg bg-white/10 p-1.5 text-white transition hover:bg-white/20"
                  >
                    <FiX className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="aspect-video w-full bg-black">
                {media.type === "video" ? (
                  <video
                    src={media.src}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <iframe
                    title={introContent.title || "Agency Introduction Video"}
                    src={media.autoplaySrc || media.src}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </main>
  );
};

export default AboutUs;
