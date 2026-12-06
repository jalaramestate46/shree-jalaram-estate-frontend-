import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiMapPin,
  FiRefreshCw,
  FiSearch,
  FiSliders,
} from "react-icons/fi";
import DOMPurify from "dompurify";
import { Link } from "react-router-dom";
import projectService from "@/service/projectService";
import { truncateText } from "@/utils/helper";
import { ensureArray } from "@/utils/array";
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
    description:
      "A modern plotted and bungalow destination built to combine practical access with future-ready appeal.",
    images: [sevenStreetImage],
  },
  
   
];

export default function ProjectsSection() {
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);
  const [visibleCards, setVisibleCards] = useState({});
  const [activeStatus, setActiveStatus] = useState("all");
  const [activeLocation, setActiveLocation] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const cardRefs = useRef({});

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      setLoading(true);

      try {
        const response = await projectService.fetchAll();
        const projectList = ensureArray(response);
        if (isMounted) {
          setProjects(projectList.length ? projectList : fallbackProjects);
        }
      } catch {
        if (isMounted) {
          setProjects(fallbackProjects);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const projectList = ensureArray(projects);

  const locationOptions = useMemo(() => {
    const unique = new Set(
      projectList
        .map((item) => item?.location)
        .filter((value) => typeof value === "string" && value.trim().length > 0)
    );

    return Array.from(unique);
  }, [projectList]);

  const filteredProjects = useMemo(() => {
    return projectList.filter((project) => {
      const statusMatch =
        activeStatus === "all" ||
        project?.status?.toLowerCase() === activeStatus.toLowerCase();

      const locationMatch =
        activeLocation === "all" ||
        (project?.location && project?.location.toLowerCase() === activeLocation.toLowerCase());

      return statusMatch && locationMatch;
    });
  }, [projectList, activeStatus, activeLocation]);

  useEffect(() => {
    if (loading || !filteredProjects.length) {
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
  }, [filteredProjects, loading]);

  const applyFilters = () => {
    setActiveStatus(selectedStatus);
    setActiveLocation(selectedLocation);
  };

  const resetFilters = () => {
    setSelectedStatus("all");
    setSelectedLocation("all");
    setActiveStatus("all");
    setActiveLocation("all");
  };

  return (
    <div className="min-h-screen bg-[#f7f6f1] pb-16 sm:pb-20">
      <section className="relative isolate overflow-hidden bg-[#1e2c1d] py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-32 top-8 h-80 w-80 rounded-full border border-white/10 sm:right-8 sm:h-[30rem] sm:w-[30rem]"
        />

        <div className="page-container relative z-10">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9e3c2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b8ce79]" />
                Thoughtfully built in Surat
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find a place
                <br />
                <span className="font-serif italic text-[#c7d99a]">to call your own.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                Explore considered communities, quality homes and promising
                addresses, brought together by local property experts you can trust.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/80">
                <span>
                  <strong className="mr-2 text-xl font-semibold text-white">
                    {projectList.length}
                  </strong>
                  featured projects
                </span>
                <span className="hidden h-5 w-px bg-white/20 sm:block" />
                <span className="inline-flex items-center gap-2">
                  <FiMapPin className="text-[#c7d99a]" />
                  Surat, Gujarat
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[540px] pb-8 pl-4 sm:pl-8">
              <div className="relative h-[260px] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/25 sm:h-[330px]">
                <img
                  src={parivaarImage}
                  alt="Thoughtfully planned homes in Surat"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#182217]/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/75">
                    Spaces with purpose
                  </p>
                  <p className="mt-1 text-xl font-semibold">A better way to belong.</p>
                </div>
              </div>
              <div className="absolute -bottom-1 right-0 w-36 overflow-hidden rounded-2xl border-4 border-[#1e2c1d] shadow-xl sm:right-2 sm:w-48">
                <img
                  src={vaikunthHomesImage}
                  alt="Vaikunth Homes project"
                  className="h-24 w-full object-cover sm:h-32"
                />
                <div className="bg-white px-3 py-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#738454]">
                    Featured
                  </p>
                  <p className="truncate text-xs font-semibold text-[#263624]">
                    Vaikunth Homes
                  </p>
                </div>
              </div>
              <div className="absolute -left-1 bottom-14 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-xl sm:-left-3">
                <p className="text-xs font-medium text-slate-500">Find your next</p>
                <p className="text-sm font-semibold text-[#263624]">chapter here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="page-container pt-12 sm:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <aside className="rounded-3xl border border-[#e8e9e1] bg-white p-6 shadow-[0_18px_50px_rgba(37,49,32,0.08)] lg:sticky lg:top-28 lg:w-[280px] lg:shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#839269]">
                  Refine your search
                </span>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#263624]">
                  Project filters
                </h2>
              </div>
              <span className="rounded-xl bg-[#f1f3eb] p-2.5 text-[#526640]">
                <FiSliders className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs">
              <span className="rounded-full bg-[#eef2e6] px-3 py-1.5 font-semibold text-[#405333]">
                {filteredProjects.length} matching
              </span>
              <span className="rounded-full bg-[#f5f5f2] px-3 py-1.5 font-medium text-slate-500">
                {projectList.length} total
              </span>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="status-filter"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Project status
                </label>
                <select
                  id="status-filter"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#839269] focus:ring-4 focus:ring-[#839269]/10"
                >
                  <option value="all">All statuses</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="location-filter"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Preferred location
                </label>
                <select
                  id="location-filter"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#839269] focus:ring-4 focus:ring-[#839269]/10"
                >
                  <option value="all">All locations</option>
                  {locationOptions.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={applyFilters}
                className="w-full rounded-xl bg-[#354632] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#263624] focus:outline-none focus:ring-4 focus:ring-[#354632]/20"
              >
                Show matching projects
              </button>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-[#cbd3bd] hover:bg-[#f7f8f4] hover:text-[#354632] focus:outline-none focus:ring-4 focus:ring-[#354632]/10"
              >
                <FiRefreshCw className="h-4 w-4" />
                Clear filters
              </button>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#718352]">
                  Explore our collection
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#263624] sm:text-4xl">
                  Exceptional projects
                </h2>
              </div>
              {!loading && (
                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-[#354632]">
                    {filteredProjects.length}
                  </span>{" "}
                  of {projectList.length} projects
                </p>
              )}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-3xl border border-[#e8e9e1] bg-white p-3.5"
                  >
                    <div className="h-52 animate-pulse rounded-2xl bg-[#eef0eb]" />
                    <div className="space-y-3 px-2 pb-2 pt-5">
                      <div className="h-5 w-2/3 animate-pulse rounded bg-[#eef0eb]" />
                      <div className="h-3 w-full animate-pulse rounded bg-[#f1f2ef]" />
                      <div className="h-3 w-4/5 animate-pulse rounded bg-[#f1f2ef]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProjects.map((project, index) => {
                  const cardId = project?._id || `project-${index}`;
                  const isOngoing =
                    String(project?.status || "").toLowerCase() === "ongoing";

                  return (
                    <Link
                      key={cardId}
                      to={buildProjectPath(project)}
                      state={{ project }}
                      ref={(element) => {
                        cardRefs.current[cardId] = element;
                      }}
                      data-card-id={cardId}
                      className={`group overflow-hidden rounded-3xl border border-[#e8e9e1] bg-white p-3.5 shadow-[0_8px_24px_rgba(37,49,32,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-[#cbd3bd] hover:shadow-[0_20px_40px_rgba(37,49,32,0.12)] ${
                        visibleCards[cardId]
                          ? "translate-y-0 opacity-100"
                          : "translate-y-4 opacity-0"
                      }`}
                      style={{ transitionDelay: `${index * 70}ms` }}
                    >
                      <div className="relative h-52 overflow-hidden rounded-2xl bg-[#eef0eb]">
                        <img
                          src={project?.images?.[0] || "/house.png"}
                          alt={project?.title || "Real estate project"}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        <span
                          className={`absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                            isOngoing
                              ? "bg-[#f3f6e9] text-[#405333]"
                              : "bg-white/95 text-slate-700"
                          }`}
                        >
                          {project?.status || "Status unavailable"}
                        </span>
                        <span className="absolute bottom-3 left-3 inline-flex max-w-[85%] items-center gap-1.5 truncate text-xs font-medium text-white">
                          <FiMapPin className="h-3.5 w-3.5 shrink-0" />
                          {project?.location || "Surat"}
                        </span>
                      </div>

                      <div className="px-1.5 pb-1 pt-4">
                        <h3 className="truncate text-xl font-semibold tracking-tight text-[#263624] transition-colors group-hover:text-[#718352]">
                          {project?.title || "Untitled project"}
                        </h3>
                        <p
                          className="mt-2 min-h-[4.5rem] text-sm leading-6 text-slate-500"
                          dangerouslySetInnerHTML={{
                            __html: truncateText(
                              DOMPurify.sanitize(project?.description || ""),
                              128
                            ),
                          }}
                        />
                        <div className="mt-4 flex items-center justify-between border-t border-[#eef0eb] pt-3">
                          <span className="text-xs font-semibold text-[#526640]">
                            Discover this project
                          </span>
                          <span className="rounded-full bg-[#f1f3eb] p-2 text-[#526640] transition group-hover:bg-[#354632] group-hover:text-white">
                            <FiArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-[#d6dbcd] bg-white px-6 py-16 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f1f3eb] text-[#526640]">
                  <FiSearch className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#263624]">
                  No projects match these filters
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try another location or clear your filters to see all projects.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-xl bg-[#354632] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263624]"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
