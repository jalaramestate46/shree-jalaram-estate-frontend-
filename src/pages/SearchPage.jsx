import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiBriefcase, FiHome, FiRefreshCw, FiSearch, FiSliders, FiX } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "@/components/PropertyCardItem";
import { propertyService } from "@/service/propertyService";
import { searchService } from "@/service/searchService";

const defaultSearchSettings = {
  pageTitle: "Search Properties In Surat",
  pageDescription:
    "Find verified residential and commercial properties with filters for buy, rent, BHK, location, and category.",
  heroImage: "",
  transactionTypeOptions: ["Buy", "Rent"],
  propertyTypeOptions: ["Residential", "Commercial"],
  categoryResidential: ["Apartment", "Flat", "Bungalows", "Farmhouses", "Plot", "PG"],
  categoryCommercial: ["Shop", "Commercial plots", "Showrooms", "Office"],
  showPropertySubtype: false,
  showBathrooms: false,
  propertySubtypeResidential: ["Apartment", "Flat", "Bungalows", "Farmhouses", "Plot"],
  propertySubtypeCommercial: ["Shop", "Commercial plots", "Showrooms", "Office"],
  bhkOptions: ["1", "2", "3", "4", "5"],
  bathroomOptions: ["1", "2", "3"],
};

const initialFilters = {
  transactionType: "all",
  category: "all",
  propertyType: "all",
  bedrooms: "",
  subCategory: "all",
  bathrooms: "",
};

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("relevant");
  const [searchSettings, setSearchSettings] = useState(defaultSearchSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchError, setSearchError] = useState("");
  const hasLoadedRef = useRef(false);

  const title = searchParams.get("q") || searchParams.get("location") || "";

  const transactionTypeOptions = useMemo(() => {
    return Array.isArray(searchSettings.transactionTypeOptions) && searchSettings.transactionTypeOptions.length
      ? searchSettings.transactionTypeOptions
      : defaultSearchSettings.transactionTypeOptions;
  }, [searchSettings]);

  const propertyTypeOptions = useMemo(() => {
    return Array.isArray(searchSettings.propertyTypeOptions) && searchSettings.propertyTypeOptions.length
      ? searchSettings.propertyTypeOptions
      : defaultSearchSettings.propertyTypeOptions;
  }, [searchSettings]);

  const categoryOptions = useMemo(() => {
    const residential = Array.isArray(searchSettings.categoryResidential) && searchSettings.categoryResidential.length
      ? searchSettings.categoryResidential
      : defaultSearchSettings.categoryResidential;
    const commercial = Array.isArray(searchSettings.categoryCommercial) && searchSettings.categoryCommercial.length
      ? searchSettings.categoryCommercial
      : defaultSearchSettings.categoryCommercial;

    if (filters.propertyType === "Residential") {
      return residential;
    }

    if (filters.propertyType === "Commercial") {
      return commercial;
    }

    return [...new Set([...residential, ...commercial])];
  }, [filters.propertyType, searchSettings]);

  const subCategoryOptions = useMemo(() => {
    if (!searchSettings.showPropertySubtype) {
      return [];
    }

    if (filters.propertyType === "Residential") {
      return Array.isArray(searchSettings.propertySubtypeResidential)
        ? searchSettings.propertySubtypeResidential
        : defaultSearchSettings.propertySubtypeResidential;
    }

    if (filters.propertyType === "Commercial") {
      return Array.isArray(searchSettings.propertySubtypeCommercial)
        ? searchSettings.propertySubtypeCommercial
        : defaultSearchSettings.propertySubtypeCommercial;
    }

    return [
      ...new Set([
        ...(Array.isArray(searchSettings.propertySubtypeResidential)
          ? searchSettings.propertySubtypeResidential
          : defaultSearchSettings.propertySubtypeResidential),
        ...(Array.isArray(searchSettings.propertySubtypeCommercial)
          ? searchSettings.propertySubtypeCommercial
          : defaultSearchSettings.propertySubtypeCommercial),
      ]),
    ];
  }, [filters.propertyType, searchSettings]);

  const bhkOptions = useMemo(() => {
    return Array.isArray(searchSettings.bhkOptions) && searchSettings.bhkOptions.length
      ? searchSettings.bhkOptions
      : defaultSearchSettings.bhkOptions;
  }, [searchSettings]);

  const bathroomOptions = useMemo(() => {
    return Array.isArray(searchSettings.bathroomOptions) && searchSettings.bathroomOptions.length
      ? searchSettings.bathroomOptions
      : defaultSearchSettings.bathroomOptions;
  }, [searchSettings]);

  const sortedResults = useMemo(() => {
    const list = [...searchResults];
    if (sortBy === "area-desc") {
      return list.sort((a, b) => Number(b?.sqt || 0) - Number(a?.sqt || 0));
    }
    if (sortBy === "area-asc") {
      return list.sort((a, b) => Number(a?.sqt || 0) - Number(b?.sqt || 0));
    }
    if (sortBy === "price-asc") {
      return list.sort((a, b) => Number(a?.price || 0) - Number(b?.price || 0));
    }
    if (sortBy === "price-desc") {
      return list.sort((a, b) => Number(b?.price || 0) - Number(a?.price || 0));
    }
    return list;
  }, [searchResults, sortBy]);

  const fetchSearch = useCallback(async (nextFilters, nextTitle) => {
    const params = {
      ...(nextTitle.trim() ? { q: nextTitle.trim(), title: nextTitle.trim() } : {}),
      ...(nextFilters.transactionType !== "all"
        ? { transactionType: nextFilters.transactionType }
        : {}),
      ...(nextFilters.category !== "all" ? { category: nextFilters.category } : {}),
      ...(nextFilters.propertyType !== "all"
        ? { propertyType: nextFilters.propertyType }
        : {}),
      ...(nextFilters.bedrooms ? { bedrooms: nextFilters.bedrooms } : {}),
      ...(nextFilters.subCategory !== "all" ? { subCategory: nextFilters.subCategory } : {}),
      ...(nextFilters.bathrooms ? { bathrooms: nextFilters.bathrooms } : {}),
    };

    setIsLoading(true);
    setSearchError("");

    try {
      const response = await propertyService.search(params);
      setSearchResults(Array.isArray(response?.data) ? response.data : []);
    } catch (error) {
      setSearchResults([]);
      setSearchError(error?.message || "Unable to load properties right now.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const applyFilters = () => {
    setShowFilters(false);
    fetchSearch(filters, searchQuery);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setSearchQuery("");
    setSortBy("relevant");
    setSearchError("");
    fetchSearch(initialFilters, "");
  };

  useEffect(() => {
    setSearchQuery(title);
  }, [title]);

  useEffect(() => {
    let mounted = true;

    const loadSearchSettings = async () => {
      try {
        const response = await searchService.getSettings();
        if (!mounted) {
          return;
        }
        setSearchSettings({
          ...defaultSearchSettings,
          ...(response?.data || {}),
        });
      } catch {
        if (mounted) {
          setSearchSettings(defaultSearchSettings);
        }
      }
    };

    loadSearchSettings();

    return () => {
      mounted = false;
    };
  }, []);

  const lastFetchedTitleRef = useRef(null);

  useEffect(() => {
    if (hasLoadedRef.current && lastFetchedTitleRef.current === title) {
      return;
    }

    hasLoadedRef.current = true;
    lastFetchedTitleRef.current = title;
    fetchSearch(initialFilters, title);
  }, [fetchSearch, title]);

  return (
    <div className="min-h-screen bg-[#f7f6f1] pb-20">
      <section
        className="relative isolate overflow-hidden bg-[#1e2c1d] py-14 text-white sm:py-16"
        style={
          searchSettings.heroImage
            ? {
                backgroundImage: `linear-gradient(rgba(24, 36, 25, 0.88), rgba(24, 36, 25, 0.9)), url(${searchSettings.heroImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"
        />

        <div className="page-container relative z-10">
          <div className="mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9e3c2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b8ce79]" />
              Property Discovery · Surat
            </span>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
              {searchSettings.pageTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-white/75">
              {searchSettings.pageDescription}
            </p>

            <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/95 p-2 shadow-2xl sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <FiSearch className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#718352]" />
                <input
                  type="text"
                  placeholder="Search by area (Adajan, Jahangirabad...), property type, or keyword..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      fetchSearch(filters, searchQuery);
                    }
                  }}
                  className="w-full rounded-xl bg-transparent py-3 pl-12 pr-4 text-sm text-[#263624] placeholder:text-[#7c8678] focus:outline-none sm:text-base"
                />
              </div>
              <button
                type="button"
                onClick={() => fetchSearch(filters, searchQuery)}
                className="rounded-xl bg-[#354632] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263624]"
              >
                Search Properties
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="page-container pt-12 sm:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#dce0d5] bg-white px-4 py-2.5 text-sm font-semibold text-[#263624] shadow-sm"
            >
              <FiSliders className="h-4 w-4 text-[#718352]" />
              {showFilters ? "Hide Filters" : "Filter Properties"}
            </button>
          </div>

          <aside
            className={`rounded-3xl border border-[#e6e8df] bg-white p-6 shadow-[0_18px_50px_rgba(38,54,36,0.06)] lg:sticky lg:top-28 lg:w-80 lg:shrink-0 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#eceee5] pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#718352]">
                  Refine Results
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#263624]">
                  Filters
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowFilters(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-[#f2f3ed] lg:hidden"
                aria-label="Close filters"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#526640]">
                  Transaction Type
                </h4>
                <div className="space-y-2">
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f4b3c]">
                    <input
                      type="radio"
                      checked={filters.transactionType === "all"}
                      onChange={() =>
                        setFilters((prev) => ({
                          ...prev,
                          transactionType: "all",
                          category: "all",
                        }))
                      }
                      className="h-4 w-4 accent-[#354632]"
                    />
                    <span>All</span>
                  </label>
                  {transactionTypeOptions.map((transactionType) => (
                    <label
                      key={transactionType}
                      className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f4b3c]"
                    >
                      <input
                        type="radio"
                        checked={filters.transactionType === transactionType}
                        onChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            transactionType,
                            category: "all",
                          }))
                        }
                        className="h-4 w-4 accent-[#354632]"
                      />
                      <span>{transactionType}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#526640]">
                  Property Type
                </h4>
                <div className="space-y-2">
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f4b3c]">
                    <input
                      type="radio"
                      checked={filters.propertyType === "all"}
                      onChange={() =>
                        setFilters((prev) => ({
                          ...prev,
                          propertyType: "all",
                          category: "all",
                        }))
                      }
                      className="h-4 w-4 accent-[#354632]"
                    />
                    <span>All Properties</span>
                  </label>
                  {propertyTypeOptions.map((propertyType) => (
                    <label
                      key={propertyType}
                      className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f4b3c]"
                    >
                      <input
                        type="radio"
                        checked={filters.propertyType === propertyType}
                        onChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            propertyType,
                            category: "all",
                          }))
                        }
                        className="h-4 w-4 accent-[#354632]"
                      />
                      <span className="inline-flex items-center gap-1.5">
                        {propertyType === "Residential" ? (
                          <FiHome className="h-3.5 w-3.5 text-[#718352]" />
                        ) : null}
                        {propertyType === "Commercial" ? (
                          <FiBriefcase className="h-3.5 w-3.5 text-[#718352]" />
                        ) : null}
                        {propertyType}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#526640]">
                  Category
                </h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFilters((prev) => ({ ...prev, category: "all" }))}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      filters.category === "all"
                        ? "bg-[#354632] text-white"
                        : "border border-[#dce0d5] bg-[#fbfaf7] text-[#4b5648] hover:border-[#9aaa7d]"
                    }`}
                  >
                    All
                  </button>
                  {categoryOptions.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, category: type }))}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        filters.category === type
                          ? "bg-[#354632] text-white"
                          : "border border-[#dce0d5] bg-[#fbfaf7] text-[#4b5648] hover:border-[#9aaa7d]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {searchSettings.showPropertySubtype && subCategoryOptions.length > 0 && (
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#526640]">
                    Property Subtype
                  </h4>
                  <div className="space-y-2">
                    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f4b3c]">
                      <input
                        type="radio"
                        checked={filters.subCategory === "all"}
                        onChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            subCategory: "all",
                          }))
                        }
                        className="h-4 w-4 accent-[#354632]"
                      />
                      <span>All</span>
                    </label>
                    {subCategoryOptions.map((subType) => (
                      <label
                        key={subType}
                        className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f4b3c]"
                      >
                        <input
                          type="radio"
                          checked={filters.subCategory === subType}
                          onChange={() =>
                            setFilters((prev) => ({
                              ...prev,
                              subCategory: subType,
                            }))
                          }
                          className="h-4 w-4 accent-[#354632]"
                        />
                        <span>{subType}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {(filters.propertyType === "Residential" || filters.propertyType === "all") && (
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#526640]">
                    Bedrooms (BHK)
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, bedrooms: "" }))}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        filters.bedrooms === ""
                          ? "bg-[#354632] text-white"
                          : "border border-[#dce0d5] bg-[#fbfaf7] text-[#4b5648] hover:border-[#9aaa7d]"
                      }`}
                    >
                      Any
                    </button>
                    {bhkOptions.map((bhk) => (
                      <button
                        key={bhk}
                        type="button"
                        onClick={() => setFilters((prev) => ({ ...prev, bedrooms: bhk }))}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                          filters.bedrooms === bhk
                            ? "bg-[#354632] text-white"
                            : "border border-[#dce0d5] bg-[#fbfaf7] text-[#4b5648] hover:border-[#9aaa7d]"
                        }`}
                      >
                        {bhk} BHK
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchSettings.showBathrooms &&
                (filters.propertyType === "Residential" || filters.propertyType === "all") && (
                  <div>
                    <label
                      htmlFor="bathrooms"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-[#526640]"
                    >
                      Bathrooms
                    </label>
                    <select
                      id="bathrooms"
                      value={filters.bathrooms}
                      onChange={(event) =>
                        setFilters((prev) => ({
                          ...prev,
                          bathrooms: event.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-3.5 py-2.5 text-sm text-[#263624] focus:border-[#718352] focus:outline-none"
                    >
                      <option value="">Any</option>
                      {bathroomOptions.map((bathroomOption) => (
                        <option key={bathroomOption} value={bathroomOption}>
                          {bathroomOption}+
                        </option>
                      ))}
                    </select>
                  </div>
                )}

              <div className="flex flex-col gap-2.5 border-t border-[#eceee5] pt-5">
                <button
                  type="button"
                  onClick={applyFilters}
                  className="w-full rounded-xl bg-[#354632] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#263624]"
                >
                  Apply Filters
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#dce0d5] bg-white px-4 py-2.5 text-sm font-semibold text-[#4b5648] transition hover:bg-[#f7f8f4]"
                >
                  <FiRefreshCw className="h-3.5 w-3.5" />
                  Reset All
                </button>
              </div>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            {searchError ? (
              <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-sm font-medium text-amber-800">
                {searchError}
              </div>
            ) : null}

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e6e8df] bg-white px-5 py-4 shadow-sm">
              <div>
                <h2 className="text-lg font-semibold text-[#263624] sm:text-xl">
                  {searchQuery ? `Results for "${searchQuery}"` : "Verified Listings"}
                </h2>
                <p className="text-xs font-medium text-[#718352]">
                  {sortedResults.length} {sortedResults.length === 1 ? "property" : "properties"} available
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <label htmlFor="sort" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5b6557]">
                  Sort:
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-3.5 py-2 text-sm font-medium text-[#263624] focus:border-[#718352] focus:outline-none"
                >
                  <option value="relevant">Most Relevant</option>
                  <option value="area-desc">Area: Largest First</option>
                  <option value="area-asc">Area: Smallest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-96 animate-pulse rounded-3xl border border-[#e6e8df] bg-white"
                  />
                ))}
              </div>
            ) : sortedResults.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {sortedResults.map((property, index) => (
                  <PropertyCard key={property?._id || index} property={property} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-[#cfd6c3] bg-white px-6 py-16 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef2e6] text-[#354632]">
                  <FiSearch className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#263624]">
                  No properties match these filters
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#5b6557]">
                  Try broadening your search criteria or reset all filters to view
                  all available listings in Surat.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-[#354632] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263624]"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
