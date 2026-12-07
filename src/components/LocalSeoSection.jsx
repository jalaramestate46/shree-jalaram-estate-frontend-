import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiChevronDown, FiMapPin } from "react-icons/fi";
import { HOME_FAQS, SURAT_CORRIDORS } from "@/data/seoCatalog";

export default function LocalSeoSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <section
      aria-labelledby="surat-corridors-heading"
      className="border-t border-[#e6e8df] bg-white py-16 sm:py-20"
    >
      <div className="page-container space-y-16">
        {/* Local Corridors Internal Linking Grid */}
        <div>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
                Surat Real Estate Directory
              </p>
              <h2
                id="surat-corridors-heading"
                className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#263624] sm:text-4xl"
              >
                Explore high-growth{" "}
                <span className="italic font-medium text-[#526640]">
                  corridors across Surat.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#5b6557] sm:text-base">
                Browse RERA-verified homes, bungalows, NA-approved residential
                plots, and commercial spaces across Surat&apos;s established
                neighborhoods.
              </p>
            </div>
            <Link
              to="/search"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dce0d5] bg-[#fbfaf7] px-5 py-2.5 text-xs font-semibold text-[#354632] transition hover:border-[#9aaa7d] hover:bg-[#eef2e6]"
            >
              View All Surat Locations
              <FiArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SURAT_CORRIDORS.map((corridor) => (
              <Link
                key={corridor.name}
                to={corridor.to}
                className="group flex flex-col justify-between rounded-2xl border border-[#e6e8df] bg-[#fbfaf7] p-6 transition hover:-translate-y-0.5 hover:border-[#9aaa7d] hover:bg-white hover:shadow-[0_14px_38px_rgba(38,54,36,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2e6] px-3 py-1 text-[11px] font-semibold text-[#405333]">
                      <FiMapPin className="h-3 w-3 text-[#718352]" />
                      {corridor.focus}
                    </span>
                    <FiArrowUpRight className="h-4 w-4 shrink-0 text-[#718352] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#263624]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#263624]">
                    {corridor.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#5b6557]">
                    {corridor.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#354632] group-hover:text-[#526640]">
                  Browse {corridor.name} listings
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Verified FAQs (Synced with FAQPage JSON-LD) */}
        <div className="grid grid-cols-1 gap-8 rounded-[2rem] border border-[#e6e8df] bg-[#fbfaf7] p-6 sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:p-11">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#718352]">
              Buyer &amp; Investor Guide
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#263624]">
              Frequently asked{" "}
              <span className="italic font-medium text-[#526640]">
                real estate questions.
              </span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5b6557]">
              Essential answers on Gujarat RERA checks, NA residential plots,
              commercial leasing, and NRI assistance in Surat.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/aboutus#progress-report"
                className="inline-flex items-center gap-2 rounded-full bg-[#354632] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#496144]"
              >
                2015&ndash;2026 Progress Report
                <FiArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contactus"
                className="inline-flex items-center gap-2 rounded-full border border-[#dce0d5] bg-white px-5 py-2.5 text-xs font-semibold text-[#354632] transition hover:border-[#9aaa7d]"
              >
                Ask Our Advisors
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#e6e8dc] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#263624] sm:text-base">
                      {faq.question}
                    </span>
                    <FiChevronDown
                      className={`h-4 w-4 shrink-0 text-[#526640] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#f0f1ea] px-5 pb-4 pt-3 text-sm leading-7 text-[#5b6557]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
