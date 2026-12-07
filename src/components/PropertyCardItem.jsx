import { propertyService } from "@/service/propertyService";
import { useEffect, useState } from "react";
import { FaBath, FaBed, FaImage, FaRulerCombined } from "react-icons/fa";
import { FiArrowUpRight, FiHeart, FiMapPin } from "react-icons/fi";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { buildPropertyPath, formatPrice } from "@/utils/seo";

const PROPERTY_IMAGE_FALLBACKS = {
  apartment:
    "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
  flat:
    "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
  bungalows:
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
  farmhouses:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
  plot:
    "https://images.unsplash.com/photo-1509112756314-34a0badb29d4?auto=format&fit=crop&w=1200&q=80",
  shop:
    "https://images.unsplash.com/photo-1519567770579-c2fc17d26e15?auto=format&fit=crop&w=1200&q=80",
  "commercial plots":
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
  showrooms:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  office:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  defaultResidential:
    "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80",
  defaultCommercial:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
};

const getPropertyCardImage = (property) => {
  const firstImage = property?.images?.[0] || "";
  const isPlaceholder =
    typeof firstImage === "string" && firstImage.includes("via.placeholder.com");

  if (firstImage && !isPlaceholder) {
    return firstImage;
  }

  const subTypeKey = (property?.subCategory || property?.category || "").trim().toLowerCase();
  if (PROPERTY_IMAGE_FALLBACKS[subTypeKey]) {
    return PROPERTY_IMAGE_FALLBACKS[subTypeKey];
  }

  const isResidential = (property?.propertyType || "").toLowerCase() === "residential";
  return isResidential
    ? PROPERTY_IMAGE_FALLBACKS.defaultResidential
    : PROPERTY_IMAGE_FALLBACKS.defaultCommercial;
};

export default function PropertyCardItem({ property, favorites }) {
  const { user } = useSelector((state) => state.auth);
  const [favorite, setFavorite] = useState(Boolean(property?.favorite));

  useEffect(() => {
    setFavorite(Boolean(property?.favorite));
  }, [property?.favorite]);

  const addToFavorite = async (propertyID) => {
    if (!user) {
      toast.info("Please sign in to save properties.");
      return;
    }
    try {
      const response = await propertyService.favoriteProperty(propertyID);
      const nextFav =
        typeof response?.isFavorite === "boolean" ? response.isFavorite : !favorite;
      setFavorite(nextFav);
      toast.success(response?.message || "Updated favorites!");
    } catch (error) {
      toast.error(error?.message || "Unable to update favorite");
    }
  };

  if (!property?.title) {
    return (
      <div className="animate-pulse overflow-hidden rounded-3xl border border-[#e6e8df] bg-white p-3.5 shadow-sm">
        <div className="flex h-56 items-center justify-center rounded-2xl bg-[#eef0e8]">
          <FaImage className="text-6xl text-[#dce0d5]" />
        </div>
        <div className="space-y-4 p-4">
          <div className="h-6 w-3/4 rounded bg-[#eef0e8]" />
          <div className="h-4 w-1/2 rounded bg-[#f4f5ef]" />
          <div className="grid grid-cols-3 gap-3 border-t border-[#eceee5] pt-4">
            <div className="h-12 rounded-xl bg-[#f4f5ef]" />
            <div className="h-12 rounded-xl bg-[#f4f5ef]" />
            <div className="h-12 rounded-xl bg-[#f4f5ef]" />
          </div>
          <div className="h-11 w-full rounded-xl bg-[#eef0e8]" />
        </div>
      </div>
    );
  }

  const cardImage = getPropertyCardImage(property);
  const isResidential = (property?.propertyType || "").toLowerCase() === "residential";
  const formattedPrice = formatPrice(property?.price);
  const categoryLabel = property?.subCategory || property?.category;
  const bedroomsLabel = property?.bedrooms
    ? /bhk/i.test(String(property.bedrooms))
      ? property.bedrooms
      : `${property.bedrooms} BHK`
    : "N/A";

  return (
    <article
      key={property._id || property.id}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#e6e8df] bg-white p-3.5 shadow-[0_12px_34px_rgba(38,54,36,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#c3ceb0] hover:shadow-[0_22px_50px_rgba(38,54,36,0.11)]"
    >
      <div className="relative h-56 overflow-hidden rounded-2xl bg-[#eef0e8]">
        <img
          src={cardImage}
          alt={property.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = isResidential
              ? PROPERTY_IMAGE_FALLBACKS.defaultResidential
              : PROPERTY_IMAGE_FALLBACKS.defaultCommercial;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131d14]/70 via-transparent to-transparent" />

        {user && favorites ? (
          <button
            type="button"
            onClick={() => addToFavorite(property._id)}
            aria-label="Toggle favorite"
            className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-md transition ${
              favorite
                ? "bg-red-500 text-white"
                : "bg-white/90 text-[#263624] hover:bg-white"
            }`}
          >
            <FiHeart className={favorite ? "fill-current" : ""} />
          </button>
        ) : null}

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-md ${
            isResidential
              ? "bg-[#eef4e1]/95 text-[#354632]"
              : "bg-[#263624]/90 text-[#d9e3c2]"
          }`}
        >
          {property.propertyType}
        </span>

        {formattedPrice ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {formattedPrice}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <h3 className="line-clamp-1 text-lg font-semibold text-[#263624] transition group-hover:text-[#526640]">
          {property.title}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#5b6557]">
          <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[#718352]" />
          <span className="truncate">{property.location || "Surat"}</span>
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {categoryLabel && (
            <span className="rounded-full bg-[#eef2e6] px-2.5 py-1 text-[11px] font-semibold text-[#405333]">
              {categoryLabel}
            </span>
          )}
          {property.transactionType && (
            <span className="rounded-full border border-[#e6e8dc] bg-[#fbfaf7] px-2.5 py-1 text-[11px] font-semibold text-[#5b6557]">
              For {property.transactionType}
            </span>
          )}
        </div>

        {isResidential ? (
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#eceee5] pt-4 text-center">
            <div className="rounded-xl bg-[#fbfaf7] py-2">
              <div className="flex items-center justify-center text-[#526640]">
                <FaBed className="h-4 w-4" />
              </div>
              <p className="mt-1 text-sm font-bold text-[#263624]">
                {bedroomsLabel}
              </p>
            </div>
            <div className="rounded-xl bg-[#fbfaf7] py-2">
              <div className="flex items-center justify-center text-[#526640]">
                <FaBath className="h-4 w-4" />
              </div>
              <p className="mt-1 text-sm font-bold text-[#263624]">
                {property.bathrooms || "N/A"} Bath
              </p>
            </div>
            <div className="rounded-xl bg-[#fbfaf7] py-2">
              <div className="flex items-center justify-center text-[#526640]">
                <FaRulerCombined className="h-4 w-4" />
              </div>
              <p className="mt-1 text-sm font-bold text-[#263624]">
                {property?.sqt?.toLocaleString() || "N/A"} sqft
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#eceee5] pt-4 text-center">
            <div className="rounded-xl bg-[#fbfaf7] py-2.5">
              <p className="text-[11px] font-medium text-[#687064]">Category</p>
              <p className="mt-0.5 text-sm font-bold text-[#263624]">
                {categoryLabel || "Commercial"}
              </p>
            </div>
            <div className="rounded-xl bg-[#fbfaf7] py-2.5">
              <p className="text-[11px] font-medium text-[#687064]">Area</p>
              <p className="mt-0.5 text-sm font-bold text-[#263624]">
                {property?.sqt?.toLocaleString() || "N/A"} sqft
              </p>
            </div>
          </div>
        )}

        <div className="mt-auto pt-4">
          <Link
            to={buildPropertyPath(property)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#354632] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#263624]"
          >
            View Details
            <FiArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
