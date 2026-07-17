import { propertyService } from "@/service/propertyService";
import { useEffect, useState } from "react";
import { FaBath, FaBed, FaRulerCombined } from "react-icons/fa";
import { FiHome, FiMapPin } from "react-icons/fi";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";
import { extractPropertyId } from "@/utils/seo";

export default function PropertyDetailsPage() {
  const [loading, setLoading] = useState(true);
  const [property, setProperty] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const { propertyId } = useParams();

  const fetchProperty = async () => {
    const cleanId = extractPropertyId(propertyId);
    if (!cleanId) {
      toast.error("Property id is missing");
      return false;
    }

    try {
      const response = await propertyService.getPropertyById(cleanId);

      setProperty(response);
    } catch (error) {
      toast.error("Unable to fetch Property", error?.message);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === property?.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? property?.images.length - 1 : prevIndex - 1
    );
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const whatsappInquiryLink = property
    ? `https://wa.me/919898082218?text=${encodeURIComponent(
        `Hello, I am interested in ${property?.title} (${property?.subCategory}) in ${property?.location}. Please share more details. Price: INR ${Number(
          property?.price || 0
        ).toLocaleString("en-IN")}. Property ID: ${property?._id}`
      )}`
    : "https://wa.me/919898082218";

  useEffect(() => {
    if (propertyId) {
      fetchProperty();
    }

    return () => {
      setProperty(null);
    };
  }, [propertyId]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Property Title */}

        {!property ? (
          <div className="mb-6 animate-pulse">
            <div className="w-full h-14 mb-2 bg-gray-200" />
            <div className="w-full h-4 mb-4 bg-gray-200" />
            <div className="flex items-center">
              <div className="w-20 h-8 bg-gray-200" />
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {property?.title}
            </h1>
            <div className="flex items-center text-gray-600 mb-4">
              <FiMapPin className="mr-1" />
              <span>
                {property?.address}, {property?.location}
              </span>
            </div>
          </div>
        )}

        {!property ? (
          <div className="animate-pulse w-full h-96 bg-gray-200"></div>
        ) : (
          <>
            {/* Image Gallery */}
            <div className="relative mb-8 rounded-xl overflow-hidden shadow-lg">
              <img
                src={property?.images[currentImageIndex]}
                alt={property?.title}
                className="w-full h-96 object-cover"
              />
              {property?.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full shadow-md hover:bg-opacity-100"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 p-2 rounded-full shadow-md hover:bg-opacity-100"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </>
              )}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {property?.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      currentImageIndex === index
                        ? "bg-white"
                        : "bg-white bg-opacity-50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {/*  adding proteptu */}

        {!property ? (
          <div className="grid grid-cols-4">
            <div className="w-full h-20"></div>
          </div>
        ) : (
          <>
            {/* Thumbnail Gallery */}
            {property?.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mb-8">
                {property?.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`rounded-lg overflow-hidden ${
                      currentImageIndex === index ? "ring-2 ring-blue-500" : ""
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${property?.title} thumbnail ${index}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {/* Property Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab("description")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "description"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Description
                </button>

                <button
                  onClick={() => setActiveTab("location")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "location"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Location
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mb-8">
              {activeTab === "description" &&
                (!property ? (
                  <div className="animate-pulse bg-gray-200 w-full h-60"></div>
                ) : (
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      About this property
                    </h3>
                    <p
                      className="text-gray-600 whitespace-pre-line"
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(property.description),
                      }}
                    ></p>
                  </div>
                ))}

              {activeTab === "location" && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Location
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    {/* Left Column: Details */}
                    <div className="space-y-4">
                      <p className="text-gray-500 text-sm">
                        Map of {property?.address}, {property?.location}
                      </p>
                      <div className="space-y-2.5">
                        <p className="text-gray-700">
                          <span className="font-bold text-gray-900">Address:</span>{" "}
                          {property?.address}
                        </p>
                        <p className="text-gray-700">
                          <span className="font-bold text-gray-900">Location:</span>{" "}
                          {property?.location}
                        </p>
                      </div>
                    </div>
                    {/* Right Column: Google Map Embed */}
                    <div className="w-full h-[220px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-gray-50">
                      <iframe
                        title="Property Real Location Map"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(
                          (property?.address || "") + ", " + (property?.location || "") + ", Surat"
                        )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Property Stats */}
            {!property ? (
              <div className="animate-pulse rounded-xl shadow-sm p-6 mb-8">
                <div className="w-full h-14 bg-gray-200 mb-4" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                    <div className="w-full h-14 bg-gray-200 mb-2" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                  </div>

                  <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                    <div className="w-full h-14 bg-gray-200 mb-2" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                  </div>

                  <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                    <div className="w-full h-14 bg-gray-200 mb-2" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                  </div>

                  <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                    <div className="w-full h-14 bg-gray-200 mb-2" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                    <div className="w-full h-14 bg-gray-200 mb-4" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Property Details
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {property?.propertyType == "Residential" && (
                    <>
                      <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                        <FaBed className="text-blue-600 text-2xl mb-2" />
                        <span className="text-gray-600">Bedrooms</span>
                        <span className="font-bold text-gray-800">
                          {property?.bedrooms}
                        </span>
                      </div>
                      <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                        <FaBath className="text-blue-600 text-2xl mb-2" />
                        <span className="text-gray-600">Bathrooms</span>
                        <span className="font-bold text-gray-800">
                          {property?.bathrooms}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                    <FaRulerCombined className="text-blue-600 text-2xl mb-2" />
                    <span className="text-gray-600">Area</span>
                    <span className="font-bold text-gray-800">
                      {property?.sqt} sq ft
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-4 border border-gray-100 rounded-lg">
                    <FiHome className="text-blue-600 text-2xl mb-2" />
                    <span className="text-gray-600">Type</span>
                    <span className="font-bold text-gray-800">
                      {property?.subCategory}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Contact Form */}
          {/* Additional Info */}
          <div className="bg-white rounded-xl shadow-sm p-6 mt-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Property Information
            </h3>
            <a
              href={whatsappInquiryLink}
              target="_blank"
              rel="noreferrer"
              className="mb-4 inline-flex w-full items-center justify-center rounded-lg bg-green-600 px-4 py-2.5 font-semibold text-white transition hover:bg-green-700"
            >
              Inquire on WhatsApp
            </a>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Property ID</span>
                <span className="font-medium">{property?._id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type</span>
                <span className="font-medium">{property?.subCategory}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Category</span>
                <span className="font-medium">{property?.propertyType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Listed</span>
                <span className="font-medium">
                  {formatDate(property?.createdAt)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Updated</span>
                <span className="font-medium">
                  {formatDate(property?.updatedAt)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
