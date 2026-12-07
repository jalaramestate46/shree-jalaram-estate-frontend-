import { Link } from "react-router-dom";
import { FiArrowRight, FiBriefcase, FiCheck, FiHome, FiLayers, FiMapPin } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

const quickSegments = [
  { label: "Residential", path: "/residential", icon: FiHome },
  { label: "Commercial", path: "/commercial", icon: FiBriefcase },
  { label: "New Projects", path: "/projects", icon: FiLayers },
];

export default function HeroSection({ homeStory }) {
  const heroKicker = homeStory?.kicker || "Welcome to Shree Jalaram · Est. 2007";
  const heroTitle = homeStory?.title || "Your trusted real estate partner in Surat";
  const heroDescription =
    homeStory?.description ||
    "Discover thoughtfully selected homes, bungalows, NA plots and commercial opportunities across Surat. Our local advisory team makes every step clear and considered.";
  const primaryLabel = homeStory?.primaryLabel || "Explore properties";
  const primaryPath = homeStory?.primaryPath || "/search";
  const secondaryLabel = homeStory?.secondaryLabel || "Talk to our team";
  const secondaryPath = homeStory?.secondaryPath || "/contactus";
  const heroImage =
    typeof homeStory?.image === "string" && homeStory.image.trim()
      ? homeStory.image
      : "/house.png";

  const titleWords = heroTitle.trim().split(/\s+/);
  const titleLead = titleWords.length > 2 ? titleWords.slice(0, -2).join(" ") : heroTitle;
  const titleAccent = titleWords.length > 2 ? titleWords.slice(-2).join(" ") : "";

  return (
    <section className="relative overflow-hidden bg-[#101b20] text-white">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#416044]/25 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-48 right-1/4 h-[32rem] w-[32rem] rounded-full bg-[#263e50]/40 blur-[120px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] rounded-full border border-white/[0.04]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10 lg:py-16">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#a6c85c]/30 bg-white/[0.05] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-200 sm:text-xs">
            <HiSparkles className="h-4 w-4 text-[#a6c85c]" />
            {heroKicker}
          </div>

          <h1 className="max-w-3xl text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem]">
            <span className="block">{titleLead}</span>
            {titleAccent && (
              <span className="mt-1 block font-serif italic font-medium text-[#b8d779]">
                {titleAccent}
              </span>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            {heroDescription}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to={primaryPath}
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#a6c85c] px-6 py-3.5 text-sm font-semibold text-[#17231c] shadow-lg shadow-[#a6c85c]/15 transition hover:-translate-y-0.5 hover:bg-[#b8d779]"
            >
              {primaryLabel}
              <FiArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={secondaryPath}
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/[0.09]"
            >
              {secondaryLabel}
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Browse:
            </span>
            {quickSegments.map((segment) => {
              const Icon = segment.icon;
              return (
                <Link
                  key={segment.path}
                  to={segment.path}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#a6c85c]/50 hover:bg-white/[0.1] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5 text-[#a6c85c]" />
                  {segment.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium text-slate-300 sm:text-sm">
            {["RERA verified listings", "14+ years in Surat", "Clear legal guidance"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#a6c85c]/15">
                  <FiCheck className="h-3 w-3 text-[#b8d779]" />
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#a6c85c]/15 to-[#4a7185]/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#1a292b] p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.4)] sm:rounded-[2rem] sm:p-3">
            <div className="relative overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem]">
              <img
                src={heroImage}
                alt={homeStory?.title ? `${homeStory.title} — Shree Jalaram Estate Agency Surat` : "Featured Shree Jalaram real estate property in Surat"}
                fetchPriority="high"
                onError={(e) => {
                  e.currentTarget.src = "/house.png";
                }}
                className="h-[320px] w-full object-cover sm:h-[430px] lg:h-[470px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101b20]/90 via-[#101b20]/15 to-[#101b20]/10" />

              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#101b20]/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md sm:left-6 sm:top-6 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b8d779]" />
                Featured development
              </span>

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c5d5a4] sm:text-xs">
                    A considered place to call home
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl text-white sm:text-3xl">
                    Find your place in Surat
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-white/80 sm:text-sm">
                    <FiMapPin className="h-3.5 w-3.5 text-[#a6c85c]" />
                    Adajan · Jahangirabad · Gaurav Path
                  </p>
                </div>
                <Link
                  to="/projects"
                  aria-label="View featured projects"
                  className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-[#a6c85c] hover:border-[#a6c85c] hover:text-[#182419]"
                >
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 right-3 rounded-2xl border border-white/15 bg-[#172329]/95 px-4 py-3 shadow-2xl backdrop-blur sm:-right-4 sm:px-5">
            <p className="font-serif text-2xl font-semibold leading-none text-[#b8d779]">14+</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-300 sm:text-[10px]">
              Years of local trust
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
