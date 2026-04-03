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
      <div className="rounded-3xl bg-[#e8eff6] p-6 sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="relative">
            <img
              src={story.heroImage}
              alt={story.heroImageAlt}
              className="h-[360px] w-full rounded-3xl object-cover sm:h-[420px]"
            />

            <div className="absolute -bottom-8 right-4 w-[58%] rounded-3xl border-4 border-white bg-white/95 p-4 shadow-xl sm:right-8 sm:p-5">
              <img
                src={story.insetImage}
                alt={story.insetImageAlt}
                className="h-28 w-full rounded-xl object-contain sm:h-32"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b17c42]">
              {story.kicker}
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {story.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{story.intro}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{story.details}</p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {story.stats?.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">{item.value}</p>
                  <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">{item.label}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-8 inline-flex rounded-full bg-blue-600 px-7 py-2.5 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 sm:px-8 sm:py-3 sm:text-xl"
            >
              {story.ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}