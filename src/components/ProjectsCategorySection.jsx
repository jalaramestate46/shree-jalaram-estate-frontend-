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
      } catch (error) {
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
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="page-container">
        <div className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f7f9f4_100%)] p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
              Featured Projects
            </p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 sm:text-4xl lg:text-5xl">
              Explore premium developments tailored to your market
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Discover curated residential opportunities presented in a cleaner, more
              professional way for modern buyers and investors.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {loading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="h-72 animate-pulse bg-slate-200" />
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
                      className={`group block overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition-all duration-700 ${
                        visibleCards[cardId]
                          ? "translate-y-0 opacity-100"
                          : "translate-y-10 opacity-0"
                      } hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_26px_60px_rgba(153,188,58,0.16)]`}
                      style={{ transitionDelay: `${index * 110}ms` }}
                    >
                      <div className="relative h-60 overflow-hidden border-b border-slate-100 bg-slate-200">
                        <img
                          src={imageSrc}
                          alt={project?.title || "Project"}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.08]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent transition duration-500 group-hover:from-slate-950/40" />

                        <div className="absolute left-4 top-4">
                          <span
                            className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition duration-500 group-hover:-translate-y-0.5 ${
                              isOngoing
                                ? "bg-primary text-slate-950"
                                : "bg-white text-slate-900"
                            }`}
                          >
                            {isOngoing ? "Ongoing Project" : "Completed Project"}
                          </span>
                        </div>

                        <div className="absolute inset-x-4 bottom-4">
                          <div className="inline-flex max-w-full rounded-full border border-white/70 bg-white/95 px-4 py-2 text-xs font-semibold text-blue-700 shadow-md sm:text-sm">
                            <span className="truncate">
                              Premium opportunity in {project?.location || "Surat"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="text-[1.85rem] font-black leading-tight text-slate-950 transition duration-300 group-hover:text-primary">
                          {project?.title || "Untitled Project"}
                        </h3>

                        <div className="mt-4 space-y-3 text-slate-700">
                          <div className="flex items-start gap-3">
                            <FiMapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                            <p className="text-sm leading-6">
                              <span className="font-semibold text-slate-900">Location:</span>{" "}
                              {project?.location || "Surat"}
                            </p>
                          </div>

                          <p className="text-sm leading-6 text-slate-600">
                            <span className="font-semibold text-slate-900">Address:</span>{" "}
                            {project?.address || "Well-connected premium neighborhood"}
                          </p>

                          <p
                            className="text-sm leading-6 text-slate-600"
                            dangerouslySetInnerHTML={{
                              __html: truncateText(
                                DOMPurify.sanitize(project?.description || ""),
                                100
                              ),
                            }}
                          />
                        </div>

                        <div className="mt-5">
                          <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-blue-700">
                            More Info
                            <FiArrowRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
            >
              View all projects
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
