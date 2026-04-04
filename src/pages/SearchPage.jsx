import { useEffect, useMemo, useRef, useState } from "react";
import { FiBriefcase, FiHome, FiSearch } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "@/components/PropertyCardItem";
import { propertyService } from "@/service/propertyService";
import { searchService } from "@/service/searchService";

const defaultSearchSettings = {
  pageTitle: "Search Properties In Surat",
  pageDescription:
    "Find residential and commercial properties with filters for buy, rent, BHK, location, and category.",
  heroImage: "",
  transactionTypeOptions: ["Buy", "Rent"],
  propertyTypeOptions: ["Residential", "Commercial"],
  categoryResidential: ["Apartment", "Bungalows", "Farmhouses", "Plot", "PG"],
  categoryCommercial: ["Shop", "Commercial plots", "Showrooms", "Office"],
  showPropertySubtype: false,
  showBathrooms: false,
  propertySubtypeResidential: ["Apartment", "Bungalows", "Farmhouses", "Plot"],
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
  const [searchSettings, setSearchSettings] = useState(defaultSearchSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchError, setSearchError] = useState("");
  const hasLoadedRef = useRef(false);

  const title = searchParams.get("q") || "";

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

  const fetchSearch = async (nextFilters = filters, nextTitle = title) => {
    const params = {
      ...(nextTitle.trim() ? { title: nextTitle.trim() } : {}),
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
      setSearchError(
        error?.message || "Unable to load properties right now."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    setShowFilters(false);
    fetchSearch(filters, searchQuery);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setSearchError("");
    fetchSearch(initialFilters, title);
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

  useEffect(() => {
    if (hasLoadedRef.current && title === searchQuery) {
      return;
    }

    hasLoadedRef.current = true;
    fetchSearch(initialFilters, title);
  }, [title]);

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="py-12 text-white"
        style={searchSettings.heroImage
          ? {
              backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.88), rgba(30, 64, 175, 0.88)), url(${searchSettings.heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : { backgroundColor: "#1d4ed8" }}
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-3 text-3xl font-bold">{searchSettings.pageTitle}</h1>
            <p className="mb-6 text-base text-blue-100">
              {searchSettings.pageDescription}
            </p>

            <div className="relative">
              <input
                type="text"
                placeholder="Search by location, property type, or keywords..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    fetchSearch(filters, searchQuery);
                  }
                }}
                className="w-full rounded-lg py-4 pl-12 pr-6 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className="rounded-lg bg-white px-4 py-2 font-semibold text-slate-800 shadow-sm"
            >
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>

          <aside
            className={`rounded-xl bg-white p-6 shadow-sm ${
              showFilters ? "block lg:w-80" : "hidden lg:block lg:w-80"
            }`}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-800">Filters</h3>
              <button
                type="button"
                onClick={() => setShowFilters(false)}
                className="text-gray-500 hover:text-gray-700 lg:hidden"
              >
                &times;
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="mb-3 font-medium text-gray-700">Transaction Type</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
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
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-600">All</span>
                  </label>
                  {transactionTypeOptions.map((transactionType) => (
                    <label key={transactionType} className="flex items-center">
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
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-gray-600">{transactionType}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-medium text-gray-700">Property Type</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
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
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-600">All Properties</span>
                  </label>
                  {propertyTypeOptions.map((propertyType) => (
                    <label key={propertyType} className="flex items-center">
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
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 flex items-center text-gray-600">
                        {propertyType === "Residential" ? <FiHome className="mr-1" /> : null}
                        {propertyType === "Commercial" ? <FiBriefcase className="mr-1" /> : null}
                        {propertyType}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-medium text-gray-700">Category</h4>
                <div className="space-y-2">
                  {categoryOptions.map((type) => (
                    <label key={type} className="flex items-center">
                      <input
                        type="radio"
                        checked={filters.category === type}
                        onChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            category: type,
                          }))
                        }
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-gray-600">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {searchSettings.showPropertySubtype && subCategoryOptions.length > 0 && (
                <div>
                  <h4 className="mb-3 font-medium text-gray-700">Property Subtype</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={filters.subCategory === "all"}
                        onChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            subCategory: "all",
                          }))
                        }
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-gray-600">All</span>
                    </label>
                    {subCategoryOptions.map((subType) => (
                      <label key={subType} className="flex items-center">
                        <input
                          type="radio"
                          checked={filters.subCategory === subType}
                          onChange={() =>
                            setFilters((prev) => ({
                              ...prev,
                              subCategory: subType,
                            }))
                          }
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-gray-600">{subType}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {(filters.propertyType === "Residential" || filters.propertyType === "all") && (
                <div>
                  <h4 className="mb-3 font-medium text-gray-700">BHK</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={filters.bedrooms === ""}
                        onChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            bedrooms: "",
                          }))
                        }
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-gray-600">Any</span>
                    </label>
                    {bhkOptions.map((bhk) => (
                      <label key={bhk} className="flex items-center">
                        <input
                          type="radio"
                          checked={filters.bedrooms === bhk}
                          onChange={() =>
                            setFilters((prev) => ({
                              ...prev,
                              bedrooms: bhk,
                            }))
                          }
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-gray-600">{bhk}BHK</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {searchSettings.showBathrooms && (filters.propertyType === "Residential" || filters.propertyType === "all") && (
                <div>
                  <label htmlFor="bathrooms" className="mb-1 block font-medium text-gray-700">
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
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex-1 rounded-lg bg-gray-200 px-4 py-2 text-gray-800 transition duration-300 hover:bg-gray-300"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={applyFilters}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-white transition duration-300 hover:bg-blue-700"
                >
                  Apply
                </button>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            {searchError ? (
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
                {searchError}
              </div>
            ) : null}

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">
                {searchQuery ? `Results for "${searchQuery}"` : "Properties"}
                <span className="ml-2 text-sm font-normal text-gray-600">
                  ({searchResults.length} found)
                </span>
              </h2>

              <div className="flex items-center">
                <label htmlFor="sort" className="mr-2 text-gray-600">
                  Sort by:
                </label>
                <select
                  id="sort"
                  className="rounded-lg border border-gray-300 px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Most Relevant</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-80 animate-pulse rounded-xl bg-white shadow-sm"
                  />
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((property, index) => (
                  <PropertyCard key={property?._id || index} property={property} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-white p-8 text-center shadow-sm">
                <h3 className="mb-2 text-xl font-semibold text-gray-800">No properties found</h3>
                <p className="mb-4 text-gray-600">
                  Try adjusting your search or filters to see more results.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg bg-blue-600 px-6 py-2 text-white transition duration-300 hover:bg-blue-700"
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
