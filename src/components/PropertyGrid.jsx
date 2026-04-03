import PropertyCardItem from "./PropertyCardItem";

const PropertyGrid = ({ filteredProperties, favorites, toggleFavorite }) => {
  const safeProperties = Array.isArray(filteredProperties) ? filteredProperties : [];

  if (safeProperties.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center sm:p-14">
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          No properties found
        </h3>
        <p className="text-gray-600">
          Try adjusting your filters to see more results.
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
