import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiAward,
  FiCheckCircle,
  FiCompass,
  FiLayers,
  FiTrendingUp,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const progressMilestones = [
  {
    year: "2015",
    category: "Residential",
    metric: "18+",
    metricLabel: "Projects Advised",
    barHeight: 28,
    corridor: "Adajan & Pal, Surat",
    title: "West Surat Residential Foundation",
    summary:
      "Formalized structured residential advisory across Adajan and Pal, establishing transparent site-visit workflows for homebuyers.",
    highlights: ["Clear-title screening", "Adajan family homes"],
  },
  {
    year: "2016",
    category: "Plots & Commercial",
    metric: "26+",
    metricLabel: "Cumulative Projects",
    barHeight: 34,
    corridor: "Olpad & Outer Ring",
    title: "NA-Approved Plotted Expansion",
    summary:
      "Scaled dedicated open-plot facilitation with demarcation checks and NA/NOC verification for long-term land investors.",
    highlights: ["NA-approved plots", "Investor land banking"],
  },
  {
    year: "2017",
    category: "Advisory",
    metric: "100%",
    metricLabel: "RERA Audit Focus",
    barHeight: 40,
    corridor: "Surat Citywide",
    title: "RERA-First Compliance Framework",
    summary:
      "Adopted Gujarat RERA verification standards across our portfolio so buyers receive documented clarity prior to booking.",
    highlights: ["RERA due diligence", "Structured paperwork"],
  },
  {
    year: "2018",
    category: "Plots & Commercial",
    metric: "38+",
    metricLabel: "Cumulative Projects",
    barHeight: 47,
    corridor: "L.P. Savani & Adajan",
    title: "Commercial Hub & Retail Growth",
    summary:
      "Expanded commercial leasing and sales across Mahalaxmi Square and Adajan business corridors for retail shops and offices.",
    highlights: ["High-street retail", "Corporate offices"],
  },
  {
    year: "2019",
    category: "Residential",
    metric: "50+",
    metricLabel: "Cumulative Projects",
    barHeight: 54,
    corridor: "Jahangirabad, Surat",
    title: "Jahangirabad Corridor Momentum",
    summary:
      "Deepened apartment and gated residential partnerships in Jahangirabad as connectivity and family demand accelerated.",
    highlights: ["3 & 4 BHK apartments", "Growth-corridor advisory"],
  },
  {
    year: "2020",
    category: "Advisory",
    metric: "2,800+",
    metricLabel: "Clients Guided",
    barHeight: 58,
    corridor: "Remote & NRI Desk",
    title: "Digital Discovery & Virtual Tours",
    summary:
      "Introduced virtual site walkthroughs and digital document reviews to keep NRI and local buyer decisions seamless.",
    highlights: ["Virtual walkthroughs", "NRI advisory desk"],
  },
  {
    year: "2021",
    category: "Residential",
    metric: "65+",
    metricLabel: "Cumulative Projects",
    barHeight: 66,
    corridor: "Ugat Canal Road",
    title: "Independent Bungalow Surge",
    summary:
      "Guided families shifting toward spacious bungalows and low-density plotted communities with private open spaces.",
    highlights: ["Luxury bungalows", "Low-density living"],
  },
  {
    year: "2022",
    category: "Residential",
    metric: "78+",
    metricLabel: "Cumulative Projects",
    barHeight: 74,
    corridor: "New Gaurav Path",
    title: "Gaurav Path & 7 Street Milestone",
    summary:
      "Delivered end-to-end advisory and bank-loan coordination for modern bungalow communities along New Gaurav Path.",
    highlights: ["7 Street Bungalows", "Bank-loan assistance"],
  },
  {
    year: "2023",
    category: "Advisory",
    metric: "5,000+",
    metricLabel: "Clients Advised",
    barHeight: 82,
    corridor: "South Gujarat",
    title: "5,000+ Client Trust Benchmark",
    summary:
      "Crossed 5,000+ cumulative client consultations backed by dedicated registration and after-sales support.",
    highlights: ["After-sales care", "Repeat family referrals"],
  },
  {
    year: "2024",
    category: "Residential",
    metric: "92+",
    metricLabel: "Cumulative Projects",
    barHeight: 88,
    corridor: "Jahangirabad & Ugat",
    title: "Flagship Community Partnerships",
    summary:
      "Strengthened flagship residential curation across Vaikunth Homes and Parivaar Bungalows with full-cycle site advisory.",
    highlights: ["Vaikunth Homes", "Parivaar Bungalows"],
  },
  {
    year: "2025",
    category: "Plots & Commercial",
    metric: "25",
    metricLabel: "Advisory Specialists",
    barHeight: 94,
    corridor: "Surat Metro Region",
    title: "25-Specialist Multi-Segment Team",
    summary:
      "Scaled to a 25-advisor team spanning residential, NA open plots, commercial showrooms, and industrial land parcels.",
    highlights: ["100+ projects milestone", "Multi-asset advisory"],
  },
  {
    year: "2026",
    category: "Advisory",
    metric: "100+",
    metricLabel: "Delivered Projects",
    barHeight: 100,
    corridor: "Digital & Adajan HQ",
    title: "Next-Gen Verified Property Platform",
    summary:
      "Launched our unified digital property portal connecting verified Surat listings, project brochures, virtual tours, and instant advisory.",
    highlights: ["Live verified catalog", "Interactive project tours"],
  },
];

const filterOptions = ["All Years", "Residential", "Plots & Commercial", "Advisory"];

function useAnimatedCounter(target, shouldStart, durationMs = 1300) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) {
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, shouldStart, durationMs]);

  return value;
}

export default function ProgressReportSection() {
  const sectionRef = useRef(null);
  const timelineWrapRef = useRef(null);
  const cardRefs = useRef({});

  const [sectionEntered, setSectionEntered] = useState(false);
  const [revealedYears, setRevealedYears] = useState({});
  const [activeFilter, setActiveFilter] = useState("All Years");
  const [activeYear, setActiveYear] = useState("2015");
  const [hoveredBarYear, setHoveredBarYear] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filteredMilestones = useMemo(() => {
    if (activeFilter === "All Years") {
      return progressMilestones;
    }
    return progressMilestones.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const countProjects = useAnimatedCounter(100, sectionEntered, 1400);
  const countClients = useAnimatedCounter(5000, sectionEntered, 1600);
  const countYears = useAnimatedCounter(12, sectionEntered, 1100);
  const countAdvisors = useAnimatedCounter(25, sectionEntered, 1200);

  // Reveal header, KPIs, and annual growth bar chart ONLY when scrolled into view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSectionEntered(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Reveal each milestone card ONLY as the user scrolls to it
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const year = entry.target.getAttribute("data-year");
          if (!year) return;

          if (entry.isIntersecting) {
            setRevealedYears((prev) => (prev[year] ? prev : { ...prev, [year]: true }));
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    filteredMilestones.forEach((item) => {
      const el = cardRefs.current[item.year];
      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [filteredMilestones]);

  // Continuous scroll-linked spine progress & active year tracker
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const wrap = timelineWrapRef.current;
      if (!wrap) return;

      const rect = wrap.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.55;
      const total = Math.max(rect.height, 1);
      const passed = viewportMid - rect.top;
      const pct = Math.max(0, Math.min(100, (passed / total) * 100));
      setScrollProgress(pct);

      let closestYear = filteredMilestones[0]?.year || "2015";
      let closestDist = Infinity;

      filteredMilestones.forEach((item) => {
        const el = cardRefs.current[item.year];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cardCenter = r.top + r.height / 2;
        const dist = Math.abs(cardCenter - viewportMid);
        if (dist < closestDist) {
          closestDist = dist;
          closestYear = item.year;
        }
      });

      setActiveYear(closestYear);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [filteredMilestones]);

  const scrollToYear = (year) => {
    const el = cardRefs.current[year];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const activeMilestone =
    filteredMilestones.find((m) => m.year === activeYear) ||
    filteredMilestones[0] ||
    progressMilestones[0];

  const displayBarYear = hoveredBarYear || activeYear;

  return (
    <section
      id="progress-report"
      ref={sectionRef}
      className="page-container scroll-mt-28"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_24px_70px_rgba(38,54,36,0.06)] sm:p-9 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#eef2e6]/80 blur-3xl"
        />

        {/* Header */}
        <div
          className={`relative flex flex-col justify-between gap-6 border-b border-[#eceee5] pb-8 transition-all duration-700 lg:flex-row lg:items-end ${
            sectionEntered ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dce4cd] bg-[#f4f7ee] px-3.5 py-1.5">
              <FiTrendingUp className="h-3.5 w-3.5 text-[#526640]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#405333]">
                Annual Progress Report · 2015 &ndash; 2026
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#263624] sm:text-4xl lg:text-[2.65rem]">
              Twelve years of{" "}
              <span className="italic font-medium text-[#526640]">
                measured growth.
              </span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5b6557] sm:text-base">
              Scroll through our year-by-year journey from 2015 to 2026 across
              Surat&apos;s residential corridors, NA-approved plots, RERA
              governance, and commercial advisory.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === option
                    ? "bg-[#354632] text-white shadow-sm"
                    : "border border-[#dce0d5] bg-[#fbfaf7] text-[#4b5648] hover:border-[#9aaa7d] hover:bg-[#eef2e6]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll-Animated KPI Counters + Annual Trajectory Bar Graph */}
        <div
          className={`mt-8 grid grid-cols-1 gap-6 transition-all duration-700 delay-150 lg:grid-cols-[0.95fr_1.05fr] ${
            sectionEntered ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* 4 Animated KPIs */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-5">
              <div className="flex items-center justify-between text-[#718352]">
                <FiLayers className="h-5 w-5" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  2015&ndash;2026
                </span>
              </div>
              <p className="mt-4 font-serif text-3xl font-semibold text-[#263624] sm:text-4xl">
                {countProjects}+
              </p>
              <p className="mt-1 text-xs font-medium text-[#5b6557]">
                Projects Delivered &amp; Advised
              </p>
            </div>

            <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-5">
              <div className="flex items-center justify-between text-[#718352]">
                <FiAward className="h-5 w-5" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  Trust
                </span>
              </div>
              <p className="mt-4 font-serif text-3xl font-semibold text-[#263624] sm:text-4xl">
                {countClients.toLocaleString()}+
              </p>
              <p className="mt-1 text-xs font-medium text-[#5b6557]">
                Clients &amp; Investors Served
              </p>
            </div>

            <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-5">
              <div className="flex items-center justify-between text-[#718352]">
                <FiCompass className="h-5 w-5" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  Report Span
                </span>
              </div>
              <p className="mt-4 font-serif text-3xl font-semibold text-[#263624] sm:text-4xl">
                {countYears} Yrs
              </p>
              <p className="mt-1 text-xs font-medium text-[#5b6557]">
                Tracked Annual Milestones
              </p>
            </div>

            <div className="rounded-2xl border border-[#263624] bg-[#263624] p-5 text-white">
              <div className="flex items-center justify-between text-[#c7d99a]">
                <FiCheckCircle className="h-5 w-5" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  Team
                </span>
              </div>
              <p className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
                {countAdvisors}+
              </p>
              <p className="mt-1 text-xs font-medium text-white/75">
                Dedicated Property Advisors
              </p>
            </div>
          </div>

          {/* Interactive Annual Growth Trajectory Bars (2015–2026) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#718352]">
                  Portfolio Growth Trajectory
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#263624]">
                  Click or hover a year to inspect milestone ({displayBarYear})
                </p>
              </div>
              <span className="rounded-full bg-[#eef2e6] px-3 py-1 text-xs font-semibold text-[#354632]">
                2015 &rarr; 2026
              </span>
            </div>

            <div className="mt-6 flex h-40 items-end gap-1.5 sm:gap-2.5">
              {progressMilestones.map((item, idx) => {
                const isSelected = displayBarYear === item.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onMouseEnter={() => setHoveredBarYear(item.year)}
                    onMouseLeave={() => setHoveredBarYear(null)}
                    onClick={() => {
                      setActiveFilter("All Years");
                      setTimeout(() => scrollToYear(item.year), 60);
                    }}
                    aria-label={`Jump to ${item.year}: ${item.title}`}
                    className="group flex h-full flex-1 flex-col items-center justify-end focus:outline-none"
                  >
                    <div className="relative flex h-full w-full items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-700 ease-out ${
                          isSelected
                            ? "bg-gradient-to-t from-[#263624] via-[#526640] to-[#a6c85c] shadow-md shadow-[#354632]/20"
                            : "bg-[#d6dec8] group-hover:bg-[#718352]"
                        }`}
                        style={{
                          height: sectionEntered ? `${item.barHeight}%` : "4%",
                          transitionDelay: `${idx * 50}ms`,
                        }}
                      />
                    </div>
                    <span
                      className={`mt-2 text-[10px] font-semibold tracking-tight transition sm:text-[11px] ${
                        isSelected ? "font-bold text-[#263624]" : "text-[#687064]"
                      }`}
                    >
                      {item.year.slice(2)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll-Driven 2015–2026 Timeline */}
        <div
          ref={timelineWrapRef}
          className="mt-12 grid grid-cols-1 gap-8 border-t border-[#eceee5] pt-10 lg:grid-cols-[310px_1fr] lg:gap-12"
        >
          {/* Sticky Left Progress Ledger */}
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#1e2c1d] p-6 text-white shadow-[0_20px_50px_rgba(30,44,29,0.18)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c7d99a]">
                  Active Year
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/85">
                  {Math.round(scrollProgress)}% read
                </span>
              </div>

              <div className="mt-3 flex items-baseline gap-3">
                <p className="font-serif text-5xl font-semibold tracking-tight text-[#c7d99a]">
                  {activeMilestone.year}
                </p>
                <span className="text-xs font-medium text-white/70">
                  {activeMilestone.corridor}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                {activeMilestone.title}
              </h3>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#718352] to-[#a6c85c] transition-all duration-150"
                  style={{ width: `${Math.max(8, scrollProgress)}%` }}
                />
              </div>

              {/* Quick Year Scrubber Pills */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                  Jump to Year
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {filteredMilestones.map((item) => {
                    const isCurrent = item.year === activeMilestone.year;
                    return (
                      <button
                        key={item.year}
                        type="button"
                        onClick={() => scrollToYear(item.year)}
                        className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                          isCurrent
                            ? "bg-[#a6c85c] text-[#182419]"
                            : "bg-white/[0.06] text-white/75 hover:bg-white/15 hover:text-white"
                        }`}
                      >
                        {item.year}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  to="/projects"
                  className="inline-flex w-full items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-[#c7d99a] transition hover:bg-[#a6c85c] hover:text-[#182419]"
                >
                  <span>Explore Current Developments</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Animated Scroll Spine + Year Cards */}
          <div className="relative pl-7 sm:pl-10">
            {/* Static track */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2.5 top-4 w-[3px] rounded-full bg-[#e6e8dc] sm:left-3.5"
            />
            {/* Scroll-drawn active botanical spine */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 top-4 w-[3px] rounded-full bg-gradient-to-b from-[#354632] via-[#718352] to-[#a6c85c] transition-all duration-150 sm:left-3.5"
              style={{ height: `calc(${scrollProgress}% - 1rem)` }}
            />

            <div className="space-y-6">
              {filteredMilestones.map((item, idx) => {
                const isRevealed = Boolean(revealedYears[item.year]);
                const isActive = activeYear === item.year;

                return (
                  <article
                    key={item.year}
                    data-year={item.year}
                    ref={(el) => {
                      cardRefs.current[item.year] = el;
                    }}
                    style={{ transitionDelay: `${Math.min(idx % 3, 2) * 80}ms` }}
                    className={`relative rounded-2xl border p-5 transition-all duration-700 ease-out sm:p-6 ${
                      isRevealed
                        ? "translate-y-0 scale-100 opacity-100"
                        : "translate-y-10 scale-[0.97] opacity-0"
                    } ${
                      isActive
                        ? "border-[#9aaa7d] bg-white shadow-[0_18px_45px_rgba(38,54,36,0.1)]"
                        : "border-[#e6e8dc] bg-[#fbfaf7] hover:border-[#c3ceb0] hover:bg-white"
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[1.68rem] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-500 sm:-left-[2.25rem] ${
                        isActive
                          ? "scale-125 border-[#354632] bg-[#a6c85c] shadow-md shadow-[#a6c85c]/40"
                          : isRevealed
                            ? "border-[#718352] bg-white"
                            : "border-[#dce0d5] bg-[#f7f6f1]"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full transition ${
                          isActive ? "bg-[#263624]" : "bg-[#718352]"
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-serif text-2xl font-semibold text-[#263624] sm:text-3xl">
                            {item.year}
                          </span>
                          <span className="rounded-full bg-[#eef2e6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#405333]">
                            {item.category}
                          </span>
                          <span className="text-xs font-medium text-[#718352]">
                            {item.corridor}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-lg font-semibold text-[#263624] sm:text-xl">
                          {item.title}
                        </h3>
                      </div>

                      <div className="rounded-xl border border-[#e6e8dc] bg-[#f7f6f1] px-3.5 py-2 text-right">
                        <p className="font-serif text-xl font-semibold leading-none text-[#263624]">
                          {item.metric}
                        </p>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#687064]">
                          {item.metricLabel}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-[#5b6557] sm:text-[15px]">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#eceee5] pt-3.5">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e7da] bg-white px-3 py-1 text-xs font-medium text-[#3f4b3c]"
                        >
                          <FiCheckCircle className="h-3.5 w-3.5 text-[#718352]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
