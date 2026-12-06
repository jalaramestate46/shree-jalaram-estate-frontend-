import { useEffect, useMemo, useState } from "react";
import {
  commercial_buy,
  commercial_rent,
  residential_buy,
  residential_rent,
} from "@/utils/constant";

const FilterSection = ({
  activeCategory,
  activeType,
  handleCategoryChange,
  handleTypeChange,
  resultCount = 0,
  totalCount = 0,
}) => {
  const [selectedArea, setSelectedArea] = useState(activeCategory);
  const [selectedType, setSelectedType] = useState(activeType);

  useEffect(() => {
    setSelectedArea(activeCategory);
    setSelectedType(activeType);
  }, [activeCategory, activeType]);

  const typeOptions = useMemo(() => {
    const residential = Array.from(new Set([...residential_buy, ...residential_rent]));
    const commercial = Array.from(new Set([...commercial_buy, ...commercial_rent]));

    if (selectedArea === "residential") {
      return residential;
    }

    if (selectedArea === "commercial") {
      return commercial;
    }

    return Array.from(new Set([...residential, ...commercial]));
  }, [selectedArea]);

  const applyFilters = () => {
    handleCategoryChange(selectedArea);
    handleTypeChange(selectedType);
  };

  const resetFilters = () => {
    setSelectedArea("all");
    setSelectedType("all");
    handleCategoryChange("all");
    handleTypeChange("all");
  };

  const handleAreaChange = (value) => {
    setSelectedArea(value);
    setSelectedType("all");
  };

  return (
    <aside className="w-full rounded-3xl border border-[#e6e8df] bg-white p-6 shadow-sm lg:sticky lg:top-28">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#718352]">
        Refine Search
      </p>
      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#263624]">Filters</h3>
      <p className="mt-1.5 text-sm text-[#5b6557]">
        Narrow down listings by area and property type.
      </p>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className="rounded-full bg-[#eef2e6] px-3 py-1 font-semibold text-[#354632]">
          {resultCount} matching
        </span>
        <span className="rounded-full bg-[#f4f5ef] px-3 py-1 font-semibold text-[#5b6557]">
          {totalCount} total
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="area-filter"
            className="mb-2 block text-sm font-semibold text-[#263624]"
          >
            Select Area
          </label>
          <select
            id="area-filter"
            value={selectedArea}
            onChange={(e) => handleAreaChange(e.target.value)}
            className="w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] outline-none transition focus:border-[#718352]"
          >
            <option value="all">All Areas</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="type-filter"
            className="mb-2 block text-sm font-semibold text-[#263624]"
          >
            Property Type
          </label>
          <select
            id="type-filter"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] outline-none transition focus:border-[#718352]"
          >
            <option value="all">All Types</option>
            {typeOptions.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={applyFilters}
          className="w-full rounded-xl bg-[#354632] py-3 text-sm font-semibold text-white transition hover:bg-[#263624]"
        >
          Apply Filters
        </button>

        <button
          type="button"
          onClick={resetFilters}
          className="w-full rounded-xl border border-[#dce0d5] bg-white py-3 text-sm font-semibold text-[#4b5648] transition hover:bg-[#f7f8f4]"
        >
          Reset
        </button>
      </div>
    </aside>
  );
};

export default FilterSection;
