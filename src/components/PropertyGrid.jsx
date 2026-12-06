import PropertyCardItem from "./PropertyCardItem";

const PropertyGrid = ({ filteredProperties, favorites, toggleFavorite }) => {
  const safeProperties = Array.isArray(filteredProperties) ? filteredProperties : [];

  if (safeProperties.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#cfd6c3] bg-white p-10 text-center sm:p-14">
        <h3 className="mb-2 font-serif text-2xl font-semibold text-[#263624]">
          No properties found
        </h3>
        <p className="text-sm text-[#5b6557]">
          Try adjusting your filters or browse our featured developments.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {safeProperties.map((property, i) => (
        <PropertyCardItem
          key={i}
          property={property}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
};

export default PropertyGrid;
