import React, { useCallback, useEffect, useState } from "react";
import { FiArrowRight, FiBriefcase, FiHome, FiRefreshCw } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import PropertyGrid from "@/components/PropertyGrid";
import { propertyService } from "@/service/propertyService";

export default function PrecedentialProperty() {
  const location = useLocation();
  const isResidential = location.pathname === "/residential";

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [properties, setProperties] = useState([]);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const propertyType = isResidential ? "Residential" : "Commercial";
      const response = await propertyService.search({ propertyType });
      setProperties(Array.isArray(response?.data) ? response.data : []);
    } catch (error) {
      setErrorMessage(error?.message || "Unable to load properties right now.");
      toast.error(error?.message || "Unable to load properties right now.");
    } finally {
      setLoading(false);
    }
  }, [isResidential]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  return (
    <div className="min-h-screen bg-[#f7f6f1] pb-20">
      <section className="relative isolate overflow-hidden bg-[#1e2c1d] py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"
        />
        <div className="page-container relative z-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9e3c2]">
                {isResidential ? <FiHome className="h-3.5 w-3.5" /> : <FiBriefcase className="h-3.5 w-3.5" />}
                {isResidential ? "Residential Portfolio" : "Commercial Portfolio"} · Surat
              </span>
              <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
                {isResidential ? "Residential" : "Commercial"}{" "}
                <span className="italic font-medium text-[#c7d99a]">Properties</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                Browse verified{" "}
                {isResidential
                  ? "homes, NA plots, apartments, and bungalows"
                  : "shops, corporate offices, showrooms, and commercial plots"}{" "}
                with trusted local guidance.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/residential"
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  isResidential
                    ? "bg-[#a6c85c] text-[#182419]"
                    : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Residential
              </Link>
              <Link
                to="/commercial"
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  !isResidential
                    ? "bg-[#a6c85c] text-[#182419]"
                    : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Commercial
              </Link>
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                All Filters
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="page-container pt-12 sm:pt-16">
        {errorMessage && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-medium text-amber-900">
            <span>{errorMessage}</span>
            <button
              type="button"
              onClick={fetchProperties}
              className="inline-flex items-center gap-2 rounded-full bg-[#354632] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#263624]"
            >
              <FiRefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <PropertyGrid filteredProperties={Array.from(new Array(6))} />
        ) : (
          <PropertyGrid filteredProperties={properties} />
        )}
      </div>
    </div>
  );
}
