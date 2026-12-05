import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import DOMPurify from "dompurify";
import projectService from "@/service/projectService";
import { ensureArray } from "@/utils/array";
import { truncateText } from "@/utils/helper";
import { buildProjectPath } from "@/utils/seo";
import sevenStreetImage from "../assets/7 street.webp";
import parivaarImage from "../assets/privaar .jpeg";
import vaikunthHomesImage from "../assets/vaikunth homes.webp";

const fallbackProjects = [
  {
    _id: "fallback-1",
    title: "Vaikunth Homes",
    location: "Jahangirabad, Surat",
    address: "Near premium residential growth corridor",
    status: "ONGOING",
    brochureUrl: "/vaikunth-homes-brochure.pdf",
    description:
      "A thoughtfully planned residential development designed for long-term value and comfortable family living.",
    images: [vaikunthHomesImage],
  },
  {
    _id: "fallback-2",
    title: "Parivaar Bungalows",
    location: "Ugat Canal Road, Surat",
    address: "Close to daily essentials and connected roads",
    status: "ONGOING",
    brochureUrl: "/parivaar-bungalows-brochure.pdf",
    description:
      "A refined bungalow community for buyers who want better planning, stronger presentation, and a premium location.",
    images: [parivaarImage],
  },
  {
    _id: "fallback-3",
    title: "7 Street Bungalows",
    location: "New Gaurav Path, Surat",
    address: "Near established residential amenities",
    status: "ONGOING",
    brochureUrl: "/7-street-bungalows-brochure.pdf",
    description:
      "A modern plotted and bungalow destination built to combine practical access with future-ready appeal.",
    images: [sevenStreetImage],
  },
];

export default function ProjectsCategorySection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCards, setVisibleCards] = useState({});
  const [hasUserScrolled, setHasUserScrolled] = useState(
    typeof window !== "undefined" ? window.scrollY > 0 : false
  );
  const didInitFetch = useRef(false);
  const cardRefs = useRef({});

  useEffect(() => {
    if (didInitFetch.current) {
      return;
    }

    didInitFetch.current = true;

    const fetchProjects = async () => {
      setLoading(true);

      try {
        const response = await projectService.fetchAll();
        const projectList = ensureArray(response);

        setProjects(projectList.length ? projectList : fallbackProjects);
      } catch {
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();

    return () => {
      setProjects([]);
    };
  }, []);

  const featuredProjects = useMemo(() => {
    return ensureArray(projects).slice(0, 6);
  }, [projects]);

  useEffect(() => {
    if (window.scrollY > 0) {
      setHasUserScrolled(true);
      return;
    }

    const handleFirstScroll = () => {
      if (window.scrollY > 0) {
        setHasUserScrolled(true);
        window.removeEventListener("scroll", handleFirstScroll);
      }
    };

    window.addEventListener("scroll", handleFirstScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleFirstScroll);
    };
  }, []);

  useEffect(() => {
    if (loading || !featuredProjects.length || !hasUserScrolled) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const cardId = entry.target.getAttribute("data-card-id");

          if (cardId) {
            setVisibleCards((prev) => ({ ...prev, [cardId]: true }));
          }

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    Object.values(cardRefs.current).forEach((element) => {
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [featuredProjects, hasUserScrolled, loading]);

  return (
    <section className="bg-[#f7f6f1] py-16 sm:py-20">
      <div className="page-container">
        <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#78865b]">
              Selected developments in Surat
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-[-0.025em] text-[#263024] sm:text-4xl lg:text-5xl">
              A place to begin your next chapter.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#687064] sm:text-base">
              Explore thoughtfully planned homes and bungalow communities from a team that knows Surat.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d9ddd1] bg-white px-5 py-3 text-sm font-semibold text-[#354632] transition hover:border-[#aab59a] hover:bg-[#f8f9f5]"
          >
            View all projects
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-[#e9e9df] bg-white shadow-sm"
                >
                  <div className="h-60 animate-pulse bg-slate-200" />
                  <div className="space-y-4 p-6">
                    <div className="h-7 w-2/3 animate-pulse rounded bg-slate-200" />
                    <div className="h-16 animate-pulse rounded bg-slate-100" />
                    <div className="h-11 w-32 animate-pulse rounded-full bg-slate-200" />
                  </div>
                </div>
              ))
            : featuredProjects.map((project, index) => {
                const imageSrc = project?.images?.[0] || "/house.png";
                const isOngoing = project?.status?.toUpperCase() === "ONGOING";
                const projectUrl = buildProjectPath(project);
                const cardId = project?._id || `featured-${index}`;

                return (
                  <Link
                    key={cardId}
                    to={projectUrl}
                    state={{ project }}
                    ref={(element) => {
                      cardRefs.current[cardId] = element;
                    }}
                    data-card-id={cardId}
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e8e8df] bg-white shadow-[0_16px_40px_rgba(47,55,39,0.07)] transition-all duration-700 ${
                      visibleCards[cardId]
                        ? "translate-y-0 opacity-100"
                        : "translate-y-10 opacity-0"
                    } hover:-translate-y-2 hover:border-[#bac4a7] hover:shadow-[0_26px_60px_rgba(64,78,50,0.14)]`}
                    style={{ transitionDelay: `${index * 110}ms` }}
                  >
                    <div className="relative h-60 overflow-hidden border-b border-slate-100 bg-slate-200">
                      <img
                        src={imageSrc}
                        alt={project?.title || "Project"}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/5" />

                      <span
                        className={`absolute left-4 top-4 inline-flex rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-xs ${
                          isOngoing
                            ? "bg-[#e9eddf] text-[#43533a]"
                            : "bg-white text-slate-900"
                        }`}
                      >
                        {isOngoing ? "Ongoing project" : "Completed project"}
                      </span>

                      <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-medium text-white">
                        <FiMapPin className="h-4 w-4" />
                        {project?.location || "Surat"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-2xl font-semibold leading-tight text-[#263024] transition duration-300 group-hover:text-[#596d43]">
                        {project?.title || "Untitled Project"}
                      </h3>
                      <p
                        className="mt-3 line-clamp-3 text-sm leading-6 text-[#687064]"
                        dangerouslySetInnerHTML={{
                          __html: truncateText(
                            DOMPurify.sanitize(project?.description || ""),
                            140
                          ),
                        }}
                      />
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#43533a]">
                        Explore project
                        <FiArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
        </div>

      </div>
    </section>
  );
}
