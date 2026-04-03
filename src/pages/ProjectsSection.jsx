import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaImage } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import DOMPurify from "dompurify";
import Alert from "@/components/Alert";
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
    <section className="bg-slate-50 py-12">
      <div className="page-container">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Real Estate Projects In Surat</h1>
          <p className="mt-3 text-lg text-slate-600 sm:text-xl">
            Browse verified ongoing and completed projects with quick filtering by status and location.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr] lg:items-start lg:gap-10">
          <aside className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
            <h3 className="text-3xl font-bold text-slate-800">Filters</h3>
            <p className="mt-2 text-sm text-slate-500">Select status and location.</p>

            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                {filteredProjects.length} matching
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">
                {projectList.length} total
              </span>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <label
                  htmlFor="status-filter"
                  className="mb-2 block text-lg font-semibold text-slate-800"
                >
                  Select Status
                </label>
                <select
                  id="status-filter"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg text-slate-700 outline-none transition focus:border-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="location-filter"
                  className="mb-2 block text-lg font-semibold text-slate-800"
                >
                  Project Location
                </label>
                <select
                  id="location-filter"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg text-slate-700 outline-none transition focus:border-blue-500"
                >
                  <option value="all">All Locations</option>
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
                className="w-full rounded-xl bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
              >
                Apply Filters
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="w-full rounded-xl bg-slate-600 py-3 text-lg font-semibold text-white transition hover:bg-slate-700"
              >
                Reset
              </button>
            </div>
          </aside>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-8">
            {loading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from(new Array(6)).map((_, i) => (
                  <div
                    key={i}
                    className="animate-pulse flex flex-col gap-4 rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-center w-full h-44 rounded-lg bg-slate-200">
                      <FaImage className="size-12 text-slate-300" />
                    </div>
                    <div className="h-6 w-2/3 rounded bg-slate-200" />
                    <div className="h-16 rounded bg-slate-200" />
                  </div>
                ))}
              </div>
            ) : filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProjects.map((project, index) => (
                  (() => {
                    const cardId = project?._id || `project-${index}`;

                    return (
                  <Link
                    key={cardId}
                    to={buildProjectPath(project)}
                    state={{ project }}
                    ref={(element) => {
                      cardRefs.current[cardId] = element;
                    }}
                    data-card-id={cardId}
                    className={`group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition-all duration-700 ${
                      visibleCards[cardId]
                        ? "translate-y-0 opacity-100"
                        : "translate-y-10 opacity-0"
                    } hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-[0_24px_55px_rgba(153,188,58,0.14)]`}
                    style={{ transitionDelay: `${index * 90}ms` }}
                  >
                    <img
                      src={project?.images?.[0] || "/house.png"}
                      alt={project?.title || "Project"}
                      className="h-56 w-full object-cover transition duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="p-5">
                      <h3 className="mb-2 text-[1.7rem] font-black leading-tight text-slate-800 transition duration-300 group-hover:text-primary">
                        {project?.title || "Untitled Project"}
                      </h3>
                      <p className="mb-3 text-sm leading-6 text-slate-600" dangerouslySetInnerHTML={{
                        __html: truncateText(DOMPurify.sanitize(project?.description || ""), 150),
                      }} />
                      <div className="flex items-center justify-between">
                        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${project?.status === "ONGOING" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-600"}`}>
                          {project?.status || "UNKNOWN"}
                        </span>
                        <span className="text-xs text-slate-500 truncate max-w-[55%]">
                          {project?.location || "No location"}
                        </span>
                      </div>

                      <div className="mt-4">
                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition duration-300 group-hover:translate-x-1 group-hover:bg-blue-700">
                          More Info
                          <FiArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                    );
                  })()
                ))}
              </div>
            ) : (
              <Alert variant="info" message="No Projects found for selected filters." />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
