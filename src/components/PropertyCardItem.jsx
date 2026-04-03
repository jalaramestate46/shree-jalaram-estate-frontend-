import { propertyService } from '@/service/propertyService';
import { useState } from 'react';
import { FaBath, FaBed, FaImage, FaRulerCombined } from 'react-icons/fa';
import { FiHeart, FiMapPin } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { buildPropertyPath } from '@/utils/seo';

const PROPERTY_IMAGE_FALLBACKS = {
    apartment: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
    bungalows: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    farmhouses: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    plot: "https://images.unsplash.com/photo-1509112756314-34a0badb29d4?auto=format&fit=crop&w=1200&q=80",
    shop: "https://images.unsplash.com/photo-1519567770579-c2fc17d26e15?auto=format&fit=crop&w=1200&q=80",
    "commercial plots": "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
    showrooms: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    defaultResidential: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80",
    defaultCommercial: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
};

const getPropertyCardImage = (property) => {
    const firstImage = property?.images?.[0] || "";
    const isPlaceholder = typeof firstImage === "string" && firstImage.includes("via.placeholder.com");

    if (firstImage && !isPlaceholder) {
        return firstImage;
    }

    const subTypeKey = (property?.subCategory || "").trim().toLowerCase();
    if (PROPERTY_IMAGE_FALLBACKS[subTypeKey]) {
        return PROPERTY_IMAGE_FALLBACKS[subTypeKey];
    }

    const isResidential = (property?.propertyType || "").toLowerCase() === "residential";
    return isResidential
        ? PROPERTY_IMAGE_FALLBACKS.defaultResidential
        : PROPERTY_IMAGE_FALLBACKS.defaultCommercial;
};

export default function PropertyCardItem({ property, favorites, toggleFavorite }) {

    const { user } = useSelector((state) => state.auth)

    const [favorite, setFavorite] = useState(property?.favorite || false);

    const addToFavorite = async (propertyID) => {
        try {
            const response = await propertyService.favoriteProperty(propertyID);
            toast.success(response?.message || "Added to favorite!")

            setFavorite(!favorite);
        } catch (error) {
            toast.error("Unable to favorite it")
            setFavorite(false);
        }
    }

    if (!property?.title) {
        return (
            <div className="animate-pulse bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300 p-4 mt-4">
                <div className="relative">
                    <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                        <FaImage className="text-8xl text-gray-100" />
                    </div>
                    <div className={`absolute bottom-4 left-4 px-3 py-1 rounded-lg text-sm font-semibold bg-gray-200`} />
                </div>

                <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-xl font-bold bg-gray-200 w-60 h-12" />
                        <p className="text-lg font-semibold flex items-center gap-4">
                            $ <div className="bg-gray-200 w-20 h-6" />
                        </p>
                    </div>

                    <div className="flex items-center text-gray-600 mb-4">
                        <div className="bg-gray-200 w-full h-8" />
                    </div>

                    <div className="grid grid-cols-3 border-t pt-4">
                        <div className="flex items-center gap-2">
                            <div className="bg-gray-200 w-full h-8" />
                            <div className="bg-gray-200 w-full h-8" />
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="bg-gray-200 w-full h-8" />
                            <div className="bg-gray-200 w-full h-8" />
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="bg-gray-200 w-full h-8" />
                            <div className="bg-gray-200 w-full h-8" />
                        </div>
                    </div>

                    <div className="block w-full h-8 mt-4 py-2 rounded-lg bg-gray-200" />
                </div>
            </div>
        )
    }

    const cardImage = getPropertyCardImage(property);

    return (
        <div key={property.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300">
            <div className="relative">
                <img
                    src={cardImage}
                    alt={property.title}
                    className="w-full h-64 object-cover"
                    loading="lazy"
                    onError={(event) => {
                        const isResidential = (property?.propertyType || "").toLowerCase() === "residential";
                        event.currentTarget.src = isResidential
                            ? PROPERTY_IMAGE_FALLBACKS.defaultResidential
                            : PROPERTY_IMAGE_FALLBACKS.defaultCommercial;
                    }}
                />

                {user && favorites &&
                    <button
                        onClick={() => addToFavorite(property._id)}
                        className={`absolute top-4 right-4 p-2 rounded-full ${favorite ? 'bg-red-500 text-white' : 'bg-white text-gray-700'}`}
                    >
                        <FiHeart className={`${favorite ? 'fill-current' : ''}`} />
                    </button>
                }
                <div className={`absolute bottom-4 left-4 px-3 py-1 rounded-lg text-sm font-semibold ${property.category === 'residential' ? 'bg-blue-600 text-white' : 'bg-purple-600 text-white'
                    }`}>
                    {property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
                </div>
            </div>

            <div className="p-6">
                <div className="mb-3">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">{property.title}</h3>
                        <div className="flex items-center text-gray-500 text-sm mt-1">
                            <FiMapPin className="mr-1 text-blue-600" />
                            {property.location}
                        </div>
                    </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        property.category === 'residential' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-purple-100 text-purple-700'
                    }`}>
                        {property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        {property.subCategory}
                    </span>
                    {property.transactionType && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                            {property.transactionType}
                        </span>
                    )}
                </div>

                {property.propertyType?.toLowerCase() === "residential" ? (
                    <div className="grid grid-cols-3 gap-3 border-t border-gray-200 pt-4 mb-4">
                        <div className="text-center">
                            <div className="flex items-center justify-center text-blue-600 text-xl mb-1">
                                <FaBed />
                            </div>
                            <p className="text-gray-700 font-bold text-lg">{property.bedrooms}BHK</p>
                            <p className="text-gray-500 text-xs">Bedrooms</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center text-blue-600 text-xl mb-1">
                                <FaBath />
                            </div>
                            <p className="text-gray-700 font-bold text-lg">{property.bathrooms}</p>
                            <p className="text-gray-500 text-xs">Bathrooms</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center text-blue-600 text-xl mb-1">
                                <FaRulerCombined />
                            </div>
                            <p className="text-gray-700 font-bold text-lg">{property?.sqt?.toLocaleString() || 'N/A'}</p>
                            <p className="text-gray-500 text-xs">sqft</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-3 border-t border-gray-200 pt-4 mb-4">
                        <div className="text-center">
                            <p className="text-gray-700 font-semibold">{property.subCategory}</p>
                            <p className="text-gray-500 text-xs">Type</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center text-blue-600 text-xl mb-1">
                                <FaRulerCombined />
                            </div>
                            <p className="text-gray-700 font-bold text-lg">{property?.sqt?.toLocaleString() || 'N/A'}</p>
                            <p className="text-gray-500 text-xs">sqft</p>
                        </div>
                    </div>
                )}

                <Link to={buildPropertyPath(property)} className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
                    View Details
                </Link>
            </div>
        </div>
    )
}
