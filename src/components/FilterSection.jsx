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
    <aside className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
      <h3 className="text-3xl font-bold text-slate-800">Filters</h3>
      <p className="mt-2 text-sm text-slate-500">Narrow down listings with area and type.</p>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
          {resultCount} matching
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">
          {totalCount} total
        </span>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <label
            htmlFor="area-filter"
            className="mb-2 block text-lg font-semibold text-slate-800"
          >
            Select Area
          </label>
          <select
            id="area-filter"
            value={selectedArea}
            onChange={(e) => handleAreaChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg text-slate-700 outline-none transition focus:border-blue-500"
          >
            <option value="all">All Areas</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="type-filter"
            className="mb-2 block text-lg font-semibold text-slate-800"
          >
            Property Type
          </label>
          <select
            id="type-filter"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg text-slate-700 outline-none transition focus:border-blue-500"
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
          className="w-full rounded-xl bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
        >
          Apply Filters
        </button>

        <button
          type="button"
          onClick={resetFilters}
          className="w-full rounded-xl bg-slate-600 py-3 text-lg font-semibold text-white transition hover:bg-slate-700"
        >
          Reset
        </button>
      </div>
    </aside>
  );
};

export default FilterSection;
