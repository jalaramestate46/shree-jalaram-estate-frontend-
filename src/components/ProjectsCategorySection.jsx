import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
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

  const featuredProjects = useMemo(() => {
    return ensureArray(projects).slice(0, 6);
  }, [projects]);

  useEffect(() => {
    if (loading || !featuredProjects.length) {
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
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    Object.values(cardRefs.current).forEach((element) => {
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [featuredProjects, loading]);

  return (
    <section className="border-t border-[#e6e8df] bg-[#fbfaf7] py-16 sm:py-20">
      <div className="page-container">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
              Selected developments in Surat
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#263624] sm:text-4xl lg:text-5xl">
              A place to begin your{" "}
              <span className="italic font-medium text-[#526640]">next chapter.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#5b6557] sm:text-base">
              Explore thoughtfully planned homes and bungalow communities from a
              team that knows Surat inside out.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d6dbcd] bg-white px-5 py-3 text-sm font-semibold text-[#263624] shadow-sm transition hover:-translate-y-0.5 hover:border-[#9aaa7d] hover:bg-[#f2f5eb]"
          >
            View all projects
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-3xl border border-[#e6e8df] bg-white p-3.5 shadow-sm"
                >
                  <div className="h-60 animate-pulse rounded-2xl bg-[#eef0e8]" />
                  <div className="space-y-4 p-4">
                    <div className="h-7 w-2/3 animate-pulse rounded bg-[#eef0e8]" />
                    <div className="h-14 animate-pulse rounded bg-[#f4f5ef]" />
                    <div className="h-9 w-32 animate-pulse rounded-full bg-[#eef0e8]" />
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
                    className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-[#e6e8df] bg-white p-3.5 shadow-[0_14px_38px_rgba(38,54,36,0.06)] transition-all duration-700 ${
                      visibleCards[cardId]
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                    } hover:-translate-y-1.5 hover:border-[#c3ceb0] hover:shadow-[0_24px_55px_rgba(38,54,36,0.12)]`}
                    style={{ transitionDelay: `${index * 90}ms` }}
                  >
                    <div className="relative h-60 overflow-hidden rounded-2xl bg-[#eef0e8]">
                      <img
                        src={imageSrc}
                        alt={project?.title || "Project"}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#131d14]/70 via-transparent to-[#131d14]/10" />

                      <span
                        className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-md sm:text-[11px] ${
                          isOngoing
                            ? "bg-[#eef4e1]/95 text-[#354632]"
                            : "bg-white/95 text-slate-800"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isOngoing ? "bg-[#65bb04]" : "bg-slate-500"
                          }`}
                        />
                        {isOngoing ? "Ongoing Project" : "Completed"}
                      </span>

                      <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        <FiMapPin className="h-3.5 w-3.5 text-[#c7d99a]" />
                        {project?.location || "Surat"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                      <h3 className="text-xl font-semibold leading-tight text-[#263624] transition duration-300 group-hover:text-[#526640] sm:text-2xl">
                        {project?.title || "Untitled Project"}
                      </h3>
                      <p
                        className="mt-2.5 line-clamp-3 text-sm leading-6 text-[#5b6557]"
                        dangerouslySetInnerHTML={{
                          __html: truncateText(
                            DOMPurify.sanitize(project?.description || ""),
                            140
                          ),
                        }}
                      />
                      <div className="mt-auto flex items-center justify-between border-t border-[#eef0e8] pt-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#526640]">
                          Explore project
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f3eb] text-[#354632] transition group-hover:bg-[#354632] group-hover:text-white">
                          <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
        </div>
      </div>
    </section>
  );
}
