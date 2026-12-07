import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { formatDate } from "@/utils/helper";
import { buildPropertyPath, formatPrice } from "@/utils/seo";
import { propertyService } from "@/service/propertyService";
import { toast } from "react-toastify";

export default function FavoritePropertyCard({ property, loading = true, onRemove }) {
  if (loading || !property) {
    return (
      <div className="animate-pulse overflow-hidden rounded-lg border border-gray-200 transition duration-300 hover:shadow-md">
        <div className="h-48 w-full bg-gray-200 object-cover" />
        <div className="p-4">
          <h4 className="h-5 w-3/4 rounded bg-gray-200 font-medium" />
          <div className="mt-2 flex items-center justify-between">
            <span className="h-4 w-24 rounded bg-gray-200" />
            <span className="h-4 w-20 rounded bg-gray-200" />
          </div>
          <div className="mt-4 flex space-x-2">
            <div className="h-9 flex-1 rounded-lg bg-gray-200" />
            <div className="h-9 w-10 rounded-lg bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  const propertyUrl = buildPropertyPath(property);
  const priceLabel = formatPrice(property?.price) || "Price on inquiry";
  const imageSrc = property?.images?.[0] || "/house.png";

  const handleRemoveFavorite = async () => {
    try {
      const response = await propertyService.favoriteProperty(property._id);
      toast.success(response?.message || "Removed from favorites.");
      if (onRemove) {
        onRemove(property._id);
      }
    } catch (error) {
      toast.error(error?.message || "Unable to update favorite");
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#e6e8df] bg-white transition duration-300 hover:shadow-md">
      <Link to={propertyUrl}>
        <img
          src={imageSrc}
          alt={property.title}
          onError={(e) => {
            e.currentTarget.src = "/house.png";
          }}
          className="h-48 w-full object-cover"
        />
      </Link>
      <div className="p-4">
        <Link to={propertyUrl} className="block font-medium text-[#263624] hover:text-[#526640]">
          {property.title}
        </Link>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-semibold text-[#354632]">{priceLabel}</span>
          <span className="text-xs text-gray-500">
            {property.createdAt ? `Saved ${formatDate(property.createdAt)}` : property.location}
          </span>
        </div>
        <div className="mt-4 flex space-x-2">
          <Link
            to={propertyUrl}
            className="flex-1 rounded-lg bg-[#354632] px-4 py-2 text-center text-sm font-medium text-white transition duration-300 hover:bg-[#263624]"
          >
            View Property
          </Link>
          <button
            type="button"
            onClick={handleRemoveFavorite}
            aria-label="Remove from saved properties"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 hover:bg-red-50"
          >
            <FiHeart className="fill-current text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
