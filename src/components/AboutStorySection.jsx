import { useLocation, useNavigate } from "react-router-dom";

export default function AboutStorySection({ story, isLoading = false }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleCtaClick = () => {
    if (!story?.ctaPath) {
      return;
    }

    if (pathname !== story.ctaPath) {
      navigate(story.ctaPath);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <section className="page-container">
        <div className="rounded-3xl bg-slate-100 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="h-[320px] animate-pulse rounded-3xl bg-slate-200" />
            <div className="space-y-4">
              <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200" />
              <div className="h-24 w-full animate-pulse rounded bg-slate-200" />
              <div className="h-12 w-56 animate-pulse rounded-full bg-slate-200" />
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
      <div className="rounded-[2rem] border border-[#e9e9df] bg-white p-6 shadow-[0_20px_65px_rgba(47,55,39,0.06)] sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="relative">
            <div className="rounded-[1.7rem] bg-[#e7e9df] p-3 sm:p-4">
              <img
                src={story.heroImage}
                alt={story.heroImageAlt}
                className="h-[340px] w-full rounded-[1.3rem] object-cover sm:h-[420px]"
              />
            </div>

            <div className="absolute bottom-6 left-6 max-w-[230px] rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur sm:bottom-8 sm:left-8 sm:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#78865b]">
                Rooted in Surat
              </p>
              <p className="mt-1 font-serif text-2xl text-[#354632]">
                {story.stats?.[1]?.value || "14+ years"}
              </p>
              <p className="mt-1 text-xs text-[#687064]">of local real estate experience</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#78865b]">
              {story.kicker}
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {story.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{story.intro}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{story.details}</p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {story.stats?.map((item) => (
                <div key={item.label} className="rounded-xl bg-[#f7f7f2] p-3 sm:bg-transparent sm:p-0">
                  <p className="text-2xl font-semibold leading-tight text-[#354632] sm:text-3xl">{item.value}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">{item.label}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-8 inline-flex rounded-full bg-[#354632] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#354632]/15 transition hover:-translate-y-0.5 hover:bg-[#263624] sm:px-8 sm:py-3.5"
            >
              {story.ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}