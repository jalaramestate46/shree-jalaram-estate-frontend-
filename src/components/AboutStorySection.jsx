import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

export default function AboutStorySection({ story, isLoading = false }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isAboutPage = pathname === "/aboutus";

  const handlePrimaryCta = () => {
    if (isAboutPage) {
      navigate("/projects");
      return;
    }

    if (story?.ctaPath) {
      navigate(story.ctaPath);
    }
  };

  if (isLoading) {
    return (
      <section className="page-container">
        <div className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="h-[340px] animate-pulse rounded-3xl bg-[#eef0e8] sm:h-[420px]" />
            <div className="space-y-5 py-2">
              <div className="h-4 w-44 animate-pulse rounded bg-[#eef0e8]" />
              <div className="h-12 w-full animate-pulse rounded bg-[#eef0e8]" />
              <div className="h-24 w-full animate-pulse rounded bg-[#f4f5ef]" />
              <div className="grid grid-cols-3 gap-3">
                <div className="h-24 animate-pulse rounded-2xl bg-[#f4f5ef]" />
                <div className="h-24 animate-pulse rounded-2xl bg-[#f4f5ef]" />
                <div className="h-24 animate-pulse rounded-2xl bg-[#f4f5ef]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!story) {
    return null;
  }

  return (
    <section className="page-container">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_24px_70px_rgba(38,54,36,0.06)] sm:p-9 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#eef2e6]/70 blur-3xl"
        />

        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:gap-14">
          {/* Framed Visual Column */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#e3e7da] bg-[#eef1e7] p-3 shadow-inner sm:p-3.5">
              <div className="relative overflow-hidden rounded-[1.3rem]">
                <img
                  src={story.heroImage || "/projects/parivaar-bungalows.jpeg"}
                  alt={story.heroImageAlt || story.title || "Shree Jalaram Estate Agency in Surat"}
                  onError={(e) => {
                    e.currentTarget.src = "/projects/parivaar-bungalows.jpeg";
                  }}
                  className="h-[340px] w-full object-cover transition duration-700 hover:scale-[1.03] sm:h-[440px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#162115]/60 via-transparent to-[#162115]/10" />

                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#182419]/75 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a6c85c]" />
                  Since 2007 · Surat
                </span>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-white/75 bg-white/95 px-5 py-3.5 shadow-xl shadow-[#263624]/15 backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[275px]">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#718352]">
                      Rooted in Surat
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold leading-none text-[#263624]">
                      {story.stats?.[1]?.value || "14+ Years"}
                    </p>
                    <p className="mt-1.5 text-xs text-[#5b6557]">
                      of trusted local advisory
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef2e6] text-[#354632]">
                    <FiCheckCircle className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative & Metrics Column */}
          <div className="pt-2 lg:pt-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfe5d4] bg-[#f7f8f4] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#718352]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#526640]">
                {story.kicker}
              </p>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.18] tracking-[-0.02em] text-[#263624] sm:text-4xl lg:text-[2.5rem]">
              {story.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#4b5648] sm:text-[1.0625rem]">
              {story.intro}
            </p>
            <p className="mt-3.5 text-base leading-relaxed text-[#5b6557]">
              {story.details}
            </p>

            {/* Structured Metrics Cards */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {story.stats?.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between rounded-2xl border border-[#e6e8dc] bg-[#f7f6f1] px-4 py-4 transition hover:border-[#c9d4b6] hover:bg-[#f2f4ec]"
                >
                  <p className="font-serif text-2xl font-semibold tracking-tight text-[#263624] sm:text-[1.75rem]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium leading-5 text-[#5b6557]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#354632] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#354632]/15 transition hover:-translate-y-0.5 hover:bg-[#263624]"
              >
                {isAboutPage ? "Explore Our Projects" : story.ctaLabel}
                <FiArrowRight className="h-4 w-4" />
              </button>

              <Link
                to={isAboutPage ? "/contactus" : "/aboutus#progress-report"}
                className="inline-flex items-center gap-2 rounded-full border border-[#d6dbcd] bg-white px-6 py-3.5 text-sm font-semibold text-[#263624] transition hover:border-[#9aaa7d] hover:bg-[#f7f8f4]"
              >
                {isAboutPage ? "Book Consultation" : "2015–2026 Progress Report"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
