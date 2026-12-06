import { propertyService } from "@/service/propertyService";
import { useEffect, useState } from "react";
import { FaBath, FaBed, FaRulerCombined, FaWhatsapp } from "react-icons/fa";
import { FiArrowLeft, FiChevronLeft, FiChevronRight, FiHome, FiMapPin, FiPhoneCall } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";
import { extractPropertyId, formatPrice } from "@/utils/seo";

export default function PropertyDetailsPage() {
  const [loading, setLoading] = useState(true);
  const [property, setProperty] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  const { propertyId } = useParams();

  useEffect(() => {
    let mounted = true;

    const fetchProperty = async () => {
      const cleanId = extractPropertyId(propertyId);
      if (!cleanId) {
        toast.error("Property id is missing");
        if (mounted) setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const response = await propertyService.getPropertyById(cleanId);
        if (mounted) {
          setProperty(response || null);
        }
      } catch (error) {
        if (mounted) {
          setProperty(null);
        }
        toast.error("Unable to fetch Property", error?.message);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    if (propertyId) {
      fetchProperty();
    } else {
      setLoading(false);
    }

    return () => {
      mounted = false;
      setProperty(null);
      setCurrentImageIndex(0);
    };
  }, [propertyId]);

  const images = Array.isArray(property?.images) && property.images.length
    ? property.images
    : ["/house.png"];

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Recently listed";
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return "Recently listed";
    return parsed.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const whatsappInquiryLink = property
    ? `https://wa.me/919898082218?text=${encodeURIComponent(
        `Hello, I am interested in ${property?.title} (${property?.subCategory}) in ${property?.location}. Please share more details.${
          property?.price
            ? ` Price: INR ${Number(property.price).toLocaleString("en-IN")}.`
            : ""
        } Property ID: ${property?._id}`
      )}`
    : "https://wa.me/919898082218";

  const isResidential = (property?.propertyType || "").toLowerCase() === "residential";
  const formattedPrice = formatPrice(property?.price);

  return (
    <div className="min-h-screen bg-[#f7f6f1] pb-20">
      <main className="page-container pt-8 sm:pt-12">
        <div className="mb-6">
          <Link
            to="/search"
            className="inline-flex items-center gap-2 rounded-full border border-[#dce0d5] bg-white px-4 py-2 text-sm font-semibold text-[#263624] transition hover:border-[#9aaa7d] hover:bg-[#f2f5eb]"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Properties
          </Link>
        </div>

        {loading ? (
          <div className="space-y-6">
            <div className="h-28 animate-pulse rounded-3xl bg-white p-6" />
            <div className="h-96 animate-pulse rounded-3xl bg-[#eef0e8]" />
          </div>
        ) : !property ? (
          <div className="rounded-3xl border border-[#e6e8df] bg-white p-12 text-center shadow-sm">
            <h1 className="font-serif text-3xl font-semibold text-[#263624]">
              Property Not Found
            </h1>
            <p className="mt-3 text-base text-[#5b6557]">
              We couldn&apos;t load this listing right now. Please explore our
              available properties.
            </p>
            <Link
              to="/search"
              className="mt-6 inline-flex rounded-full bg-[#354632] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263624]"
            >
              Browse Properties
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8 rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_18px_50px_rgba(38,54,36,0.05)] sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#eef2e6] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#354632]">
                      {property.propertyType}
                    </span>
                    {property.subCategory && (
                      <span className="rounded-full border border-[#e6e8dc] bg-[#fbfaf7] px-3.5 py-1 text-xs font-semibold text-[#5b6557]">
                        {property.subCategory}
                      </span>
                    )}
                    {property.transactionType && (
                      <span className="rounded-full bg-[#263624] px-3.5 py-1 text-xs font-semibold text-[#d9e3c2]">
                        For {property.transactionType}
                      </span>
                    )}
                  </div>

                  <h1 className="mt-4 font-serif text-3xl font-semibold text-[#263624] sm:text-4xl">
                    {property?.title}
                  </h1>
                  <p className="mt-3 flex items-center gap-2 text-base text-[#5b6557]">
                    <FiMapPin className="h-4 w-4 shrink-0 text-[#718352]" />
                    <span>
                      {[property?.address, property?.location].filter(Boolean).join(", ")}
                    </span>
                  </p>
                </div>

                {formattedPrice ? (
                  <div className="rounded-2xl border border-[#dce4cd] bg-[#f4f7ee] px-5 py-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#526640]">
                      Listed Price
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-[#263624]">
                      {formattedPrice}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Image Gallery */}
            <div className="mb-8 overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-3 shadow-[0_18px_50px_rgba(38,54,36,0.05)] sm:p-4">
              <div className="relative h-[280px] overflow-hidden rounded-[1.4rem] bg-[#eef0e8] sm:h-[440px]">
                <img
                  src={images[currentImageIndex]}
                  alt={property?.title}
                  className="h-full w-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Previous image"
                      className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#263624] shadow-lg transition hover:bg-white"
                    >
                      <FiChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next image"
                      className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#263624] shadow-lg transition hover:bg-white"
                    >
                      <FiChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {images.map((_, index) => (
                    <button
                      type="button"
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      aria-label={`Select image ${index + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        currentImageIndex === index
                          ? "w-7 bg-white"
                          : "w-2.5 bg-white/55"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
                  {images.map((img, index) => (
                    <button
                      type="button"
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`overflow-hidden rounded-xl border transition ${
                        currentImageIndex === index
                          ? "border-[#354632] ring-2 ring-[#718352]/40"
                          : "border-[#e6e8df] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${property?.title} thumbnail ${index + 1}`}
                        className="h-16 w-full object-cover sm:h-20"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details & Sidebar */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <div className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex gap-3 border-b border-[#eceee5] pb-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab("description")}
                      className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                        activeTab === "description"
                          ? "bg-[#354632] text-white"
                          : "border border-[#dce0d5] bg-white text-[#4b5648] hover:bg-[#f7f8f4]"
                      }`}
                    >
                      Description
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("location")}
                      className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                        activeTab === "location"
                          ? "bg-[#354632] text-white"
                          : "border border-[#dce0d5] bg-white text-[#4b5648] hover:bg-[#f7f8f4]"
                      }`}
                    >
                      Location &amp; Map
                    </button>
                  </div>

                  <div className="pt-6">
                    {activeTab === "description" && (
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-[#263624]">
                          About this property
                        </h2>
                        <div
                          className="mt-4 whitespace-pre-line text-base leading-7 text-[#4b5648]"
                          dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(
                              property.description || "Details available upon inquiry."
                            ),
                          }}
                        />
                      </div>
                    )}

                    {activeTab === "location" && (
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-[#263624]">
                          Location Details
                        </h2>
                        <div className="mt-5 grid grid-cols-1 items-start gap-6 md:grid-cols-2">
                          <div className="space-y-3 rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-5">
                            <p className="text-sm text-[#4b5648]">
                              <span className="font-semibold text-[#263624]">Address:</span>{" "}
                              {property?.address || "Surat"}
                            </p>
                            <p className="text-sm text-[#4b5648]">
                              <span className="font-semibold text-[#263624]">Area:</span>{" "}
                              {property?.location || "Surat"}
                            </p>
                          </div>
                          <div className="h-[240px] w-full overflow-hidden rounded-2xl border border-[#e6e8df] bg-[#f7f6f1]">
                            <iframe
                              title="Property Real Location Map"
                              width="100%"
                              height="100%"
                              style={{ border: 0 }}
                              loading="lazy"
                              allowFullScreen
                              referrerPolicy="no-referrer-when-downgrade"
                              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                                `${property?.address || ""}, ${property?.location || ""}, Surat`
                              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-sm sm:p-8">
                  <h3 className="font-serif text-2xl font-semibold text-[#263624]">
                    Property Specifications
                  </h3>
                  <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
                    {isResidential && (
                      <>
                        <div className="flex flex-col items-center rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-4">
                          <FaBed className="mb-2 text-xl text-[#526640]" />
                          <span className="text-xs text-[#687064]">Bedrooms</span>
                          <span className="mt-1 font-bold text-[#263624]">
                            {property?.bedrooms || "N/A"}
                          </span>
                        </div>
                        <div className="flex flex-col items-center rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-4">
                          <FaBath className="mb-2 text-xl text-[#526640]" />
                          <span className="text-xs text-[#687064]">Bathrooms</span>
                          <span className="mt-1 font-bold text-[#263624]">
                            {property?.bathrooms || "N/A"}
                          </span>
                        </div>
                      </>
                    )}
                    <div className="flex flex-col items-center rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-4">
                      <FaRulerCombined className="mb-2 text-xl text-[#526640]" />
                      <span className="text-xs text-[#687064]">Area</span>
                      <span className="mt-1 font-bold text-[#263624]">
                        {property?.sqt || "N/A"} sq ft
                      </span>
                    </div>
                    <div className="flex flex-col items-center rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-4">
                      <FiHome className="mb-2 text-xl text-[#526640]" />
                      <span className="text-xs text-[#687064]">Type</span>
                      <span className="mt-1 font-bold text-[#263624]">
                        {property?.subCategory || property?.category || property?.propertyType}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="h-fit rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_18px_50px_rgba(38,54,36,0.06)] sm:p-7 lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#718352]">
                  Advisor Desk
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#263624]">
                  Property Information
                </h3>

                <div className="mt-5 space-y-3">
                  <a
                    href={whatsappInquiryLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1ebe57]"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    Inquire on WhatsApp
                  </a>

                  <Link
                    to="/contactus"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#354632] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#263624]"
                  >
                    <FiPhoneCall className="h-4 w-4" />
                    Schedule Site Visit
                  </Link>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#eceee5] pt-5 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#687064]">Property ID</span>
                    <span className="truncate font-semibold text-[#263624]">{property?._id}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#687064]">Type</span>
                    <span className="font-semibold text-[#263624]">
                      {property?.subCategory || property?.category || property?.propertyType}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#687064]">Category</span>
                    <span className="font-semibold text-[#263624]">{property?.propertyType}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#687064]">Listed</span>
                    <span className="font-semibold text-[#263624]">{formatDate(property?.createdAt)}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#687064]">Updated</span>
                    <span className="font-semibold text-[#263624]">{formatDate(property?.updatedAt)}</span>
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
