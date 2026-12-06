import { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiMapPin,
  FiPhoneCall,
  FiPlayCircle,
} from "react-icons/fi";
import { Link, useLocation, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import projectService from "@/service/projectService";
import Alert from "@/components/Alert";
import Service from "@/service/service";
import { parseVideoMedia } from "@/utils/media";

const api = new Service();

const defaultInquirySettings = {
  developedByLabel: "Presented by",
  developedByDefault: "Shree Jalaram Estate Agency",
  cardTitle: "Request Project Details",
  buttonLabel: "Get Offer & Pricing",
  note: "Priority callback & site visit support",
};

export default function ProjectDetails() {
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState(null);
  const [inquirySettings, setInquirySettings] = useState(defaultInquirySettings);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [leadForm, setLeadForm] = useState({
    name: "",
    mobile: "",
  });
  const [submittingLead, setSubmittingLead] = useState(false);

  const { projectSlug } = useParams();
  const location = useLocation();

  useEffect(() => {
    const fetchProject = async () => {
      const fallbackProject = location.state?.project;

      if (fallbackProject) {
        setProject(fallbackProject);
        setLoading(false);
        return;
      }

      if (!projectSlug) {
        toast.error("Project slug is missing.");
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const response = await projectService.findProjectById(projectSlug);
        setProject(response?.data || null);
      } catch {
        setProject(null);
        toast.error("Unable to fetch project details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();

    return () => {
      setProject(null);
      setCurrentImageIndex(0);
    };
  }, [location.state, projectSlug]);

  useEffect(() => {
    let mounted = true;

    const fetchInquirySettings = async () => {
      try {
        const response = await api.get("/content/inquiry");

        if (!mounted) {
          return;
        }

        setInquirySettings({
          ...defaultInquirySettings,
          ...(response?.data || {}),
        });
      } catch {
        if (mounted) {
          setInquirySettings(defaultInquirySettings);
        }
      }
    };

    fetchInquirySettings();

    return () => {
      mounted = false;
    };
  }, []);

  const images = useMemo(() => {
    const list =
      Array.isArray(project?.images) && project.images.length
        ? project.images
        : ["/house.png"];

    return list;
  }, [project]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const detailCards = [
    {
      label: "Project Status",
      value: project?.status
        ? project.status.charAt(0) + project.status.slice(1).toLowerCase()
        : "Available",
    },
    {
      label: "Location",
      value: project?.location || "Surat",
    },
    {
      label: "Development Type",
      value: project?.projectType || "Residential & Plotted",
    },
  ];

  const projectAmenities = useMemo(() => {
    if (Array.isArray(project?.amenities) && project.amenities.length) {
      return project.amenities;
    }

    return [
      "Architectural entrance gate",
      "Wide well-planned internal roads",
      "Modern street lighting",
      "Clear-title & RERA documentation",
      "High-growth neighborhood access",
      "Dedicated advisory & site support",
    ];
  }, [project]);

  const faqItems = useMemo(() => {
    if (Array.isArray(project?.faqs) && project.faqs.length) {
      return project.faqs;
    }

    return [
      {
        question: "Is this project suitable for end users and investors?",
        answer:
          "Yes. The layout and location are presented to appeal to both families looking for a reliable option and investors seeking long-term value.",
      },
      {
        question: "Can I request pricing and availability details?",
        answer:
          "Yes. Use the contact form or brochure button on this page and our team can share the latest details with you.",
      },
      {
        question: "Can I schedule a site visit?",
        answer:
          "Yes. You can request a callback and our team will help coordinate your personal site visit.",
      },
    ];
  }, [project]);

  const overview = useMemo(() => {
    const fallbackStatus = project?.status === "COMPLETED" ? "Completed" : "Ongoing";

    return {
      heading: project?.overview?.heading || `About ${project?.title || "This Project"}`,
      highlight:
        project?.overview?.highlight ||
        `Prime opportunity in ${project?.location || "Surat"} with verified documentation and guided support.`,
      projectArea: project?.overview?.projectArea || "Prime",
      configurations: project?.overview?.configurations || "On inquiry",
      reraStatus: project?.overview?.reraStatus || fallbackStatus,
    };
  }, [project]);

  const virtualTour = useMemo(() => {
    return {
      url: project?.virtualTourUrl || "",
      title: project?.virtualTourTitle || "Project Walkthrough Available on Request",
      description:
        project?.virtualTourDescription ||
        "Contact our advisory desk to receive site walkthrough videos, floor layouts, and live tour scheduling.",
    };
  }, [project]);

  const contactCard = useMemo(() => {
    return {
      developedByLabel: inquirySettings.developedByLabel || defaultInquirySettings.developedByLabel,
      developedBy:
        project?.developedBy ||
        inquirySettings.developedByDefault ||
        defaultInquirySettings.developedByDefault,
      title: project?.contactTitle || inquirySettings.cardTitle || defaultInquirySettings.cardTitle,
      note: project?.contactNote || inquirySettings.note || defaultInquirySettings.note,
      buttonLabel:
        project?.contactButtonLabel ||
        inquirySettings.buttonLabel ||
        defaultInquirySettings.buttonLabel,
    };
  }, [project, inquirySettings]);

  const brochureDownloadUrl = useMemo(() => {
    const projectSpecificUrl = project?.brochureUrl || project?.brochure || project?.brochurePdf;

    if (projectSpecificUrl) {
      return projectSpecificUrl;
    }

    const matchKey = `${projectSlug || ""} ${project?.title || ""}`.toLowerCase();

    if (matchKey.includes("parivaar") || matchKey.includes("privaar")) {
      return "/parivaar-bungalows-brochure.pdf";
    }

    if (matchKey.includes("vaikunth")) {
      return "/vaikunth-homes-brochure.pdf";
    }

    if (
      matchKey.includes("7 street") ||
      matchKey.includes("7-street") ||
      matchKey.includes("street bungalows")
    ) {
      return "/7-street-bungalows-brochure.pdf";
    }

    return "/brochure.pdf";
  }, [project, projectSlug]);

  const mapQuery = useMemo(() => {
    const address = project?.address || "";
    const locationName = project?.location || "";
    const projectTitle = project?.title || "";
    const combined = [address, locationName, projectTitle, "Surat"].filter(Boolean).join(", ");

    return encodeURIComponent(combined || "Surat, Gujarat");
  }, [project]);

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const mapEmbedUrl = googleMapsApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${googleMapsApiKey}&q=${mapQuery}`
    : `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  const handleBrochureDownload = async () => {
    if (!brochureDownloadUrl) {
      toast.error("Brochure is not available right now.");
      return;
    }

    try {
      const response = await fetch(brochureDownloadUrl, { cache: "no-store" });

      if (!response.ok) {
        throw new Error("Brochure file not found");
      }

      const pdfBlob = await response.blob();
      const blobUrl = URL.createObjectURL(pdfBlob);
      const anchor = document.createElement("a");

      anchor.href = blobUrl;

      const rawTitle = (project?.title || "Project Brochure").trim();
      const sanitizedTitle = rawTitle.replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, " ");
      const brochureFileName =
        sanitizedTitle.toLowerCase() === "7 street bungalows"
          ? "7 Street Bungalows.pdf"
          : `${sanitizedTitle}.pdf`;

      anchor.download = brochureFileName;

      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(blobUrl);
    } catch {
      toast.error("Unable to download brochure right now.");
    }
  };

  const handleLeadChange = (event) => {
    const { name, value } = event.target;

    setLeadForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLeadSubmit = async (event) => {
    event.preventDefault();

    if (!leadForm.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    if (!/^\d{10}$/.test(leadForm.mobile.replace(/\D/g, ""))) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmittingLead(true);

    try {
      const rawProjectId = project?._id ? String(project._id) : "";
      const isValidProjectId =
        /^[a-f0-9]{24}$/i.test(rawProjectId) ||
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawProjectId);

      const inquiryPayload = {
        type: "project",
        name: leadForm.name,
        mobile: leadForm.mobile,
        message: `Lead request for ${project?.title || "project"}`,
        consent: true,
        ...(isValidProjectId ? { projectId: rawProjectId } : {}),
      };

      await api.post("/inquiries", inquiryPayload);
      toast.success("Your inquiry has been submitted. Our team will contact you soon.");
      setLeadForm({
        name: "",
        mobile: "",
      });
    } catch {
      toast.error("Unable to submit your inquiry right now.");
    } finally {
      setSubmittingLead(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6f1] pb-20">
      <main className="page-container pt-8 sm:pt-12">
        <div className="mb-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#dce0d5] bg-white px-4 py-2 text-sm font-semibold text-[#263624] transition hover:border-[#9aaa7d] hover:bg-[#f2f5eb]"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>

        {loading ? (
          <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="space-y-4 rounded-[2rem] border border-[#e6e8df] bg-white p-8 shadow-sm">
                <div className="h-9 w-40 animate-pulse rounded-full bg-[#eef0e8]" />
                <div className="h-12 w-2/3 animate-pulse rounded bg-[#eef0e8]" />
                <div className="h-7 w-full animate-pulse rounded bg-[#f4f5ef]" />
              </div>
              <div className="rounded-[2rem] border border-[#e6e8df] bg-white p-8 shadow-sm">
                <div className="h-40 animate-pulse rounded-3xl bg-[#f4f5ef]" />
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
              <div className="h-[420px] animate-pulse rounded-[2rem] bg-[#eef0e8]" />
              <div className="h-[420px] animate-pulse rounded-[2rem] bg-[#f4f5ef]" />
            </div>
          </section>
        ) : !project ? (
          <Alert
            variant="info"
            title="Project not found"
            message="We could not load this project right now. Please try again or explore other projects."
            className="border border-[#dce4cd] bg-[#f4f7ee] text-[#263624]"
          />
        ) : (
          <section className="space-y-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_18px_50px_rgba(38,54,36,0.06)] sm:p-8">
                <div className="inline-flex rounded-full bg-[#eef2e6] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#405333]">
                  Home / Projects / {project?.title}
                </div>

                <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#263624] sm:text-5xl">
                  {project?.title}
                </h1>

                <p className="mt-4 flex items-start gap-2 text-base leading-7 text-[#5b6557] sm:text-lg">
                  <FiMapPin className="mt-1 h-5 w-5 shrink-0 text-[#718352]" />
                  <span>
                    {[project?.address, project?.location].filter(Boolean).join(", ")}
                  </span>
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#354632] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a6c85c]" />
                    {project?.status === "COMPLETED" ? "Completed Project" : "Ongoing Project"}
                  </span>
                  <span className="rounded-full border border-[#dce4cd] bg-[#f7f8f4] px-4 py-2 text-xs font-semibold text-[#405333]">
                    Verified Development Showcase
                  </span>
                </div>
              </div>

              <aside className="flex flex-col justify-between rounded-[2rem] bg-[#1e2c1d] p-6 text-white shadow-[0_22px_55px_rgba(30,44,29,0.2)] sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c7d99a]">
                    Project Brochure &amp; Advisory
                  </p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                    Contact Us For Details
                  </p>
                  <p className="mt-2.5 text-sm leading-6 text-white/75">
                    Get floor layouts, current availability, and guided support from
                    our Surat team.
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleBrochureDownload}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a6c85c] px-5 py-3.5 text-sm font-semibold text-[#182419] transition hover:bg-[#b8d773]"
                  >
                    <FiDownload className="h-4 w-4" />
                    Download Brochure
                  </button>
                  <Link
                    to="/contactus"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.12]"
                  >
                    <FiPhoneCall className="h-4 w-4" />
                    Request A Call
                  </Link>
                </div>
              </aside>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
              <div className="overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white shadow-[0_18px_50px_rgba(38,54,36,0.06)]">
                <div className="relative h-[260px] bg-[#eef0e8] sm:h-[420px]">
                  <img
                    src={images[currentImageIndex]}
                    alt={project?.title}
                    className="h-full w-full object-cover"
                  />

                  {images.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#263624] shadow-md transition hover:bg-white"
                        aria-label="Previous image"
                      >
                        <FiChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#263624] shadow-md transition hover:bg-white"
                        aria-label="Next image"
                      >
                        <FiChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  ) : null}
                </div>

                {images.length > 1 ? (
                  <div className="grid grid-cols-4 gap-3 border-t border-[#eceee5] p-4 sm:grid-cols-5">
                    {images.map((image, index) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setCurrentImageIndex(index)}
                        className={`overflow-hidden rounded-2xl border transition ${
                          currentImageIndex === index
                            ? "border-[#354632] ring-2 ring-[#718352]/40"
                            : "border-[#e6e8df]"
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${project?.title} ${index + 1}`}
                          className="h-20 w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-[#e6e8df] bg-white p-4 shadow-[0_18px_50px_rgba(38,54,36,0.06)] sm:p-5">
                <div className="h-full overflow-hidden rounded-[1.5rem] bg-[#eef0e8]">
                  <img
                    src={images[1] || images[0]}
                    alt={`${project?.title} secondary`}
                    className="h-full min-h-[280px] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {detailCards.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#e6e8df] bg-white px-6 py-5 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#718352]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-[#263624]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
              <div className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_18px_50px_rgba(38,54,36,0.05)] sm:p-8">
                <div className="flex flex-wrap gap-2.5 border-b border-[#eceee5] pb-5">
                  {[
                    { id: "overview", label: "Overview" },
                    { id: "amenities", label: "Amenities" },
                    { id: "location", label: "Location" },
                    { id: "virtual-tour", label: "Virtual Tour" },
                    { id: "faq", label: "FAQ" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                        activeTab === tab.id
                          ? "bg-[#354632] text-white shadow-sm"
                          : "border border-[#dce0d5] bg-white text-[#4b5648] hover:bg-[#f7f8f4]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="pt-6">
                  {activeTab === "overview" ? (
                    <div className="space-y-6">
                      <h2 className="font-serif text-2xl font-semibold text-[#263624] sm:text-3xl">
                        {overview.heading}
                      </h2>
                      <div
                        className="space-y-4 text-base leading-8 text-[#4b5648]"
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(
                            project?.description || "Project description is not available."
                          ),
                        }}
                      />

                      <div className="rounded-2xl border border-[#dce4cd] bg-[#f4f7ee] px-5 py-4 text-sm font-semibold text-[#354632] sm:text-base">
                        {overview.highlight}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718352]">
                            Project Area
                          </p>
                          <p className="mt-1.5 font-serif text-2xl font-semibold text-[#263624]">
                            {overview.projectArea}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718352]">
                            Configurations
                          </p>
                          <p className="mt-1.5 font-serif text-2xl font-semibold text-[#263624]">
                            {overview.configurations}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718352]">
                            RERA / Status
                          </p>
                          <p className="mt-1.5 font-serif text-2xl font-semibold text-[#263624]">
                            {overview.reraStatus}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "amenities" ? (
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#263624] sm:text-3xl">
                        Project Highlights &amp; Amenities
                      </h2>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {projectAmenities.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-3 rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] px-4 py-3.5 text-sm font-medium text-[#33402f]"
                          >
                            <FiCheckCircle className="h-4 w-4 shrink-0 text-[#688045]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "location" ? (
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#263624] sm:text-3xl">
                        Project Location
                      </h2>
                      <div className="mt-5 grid gap-4 md:grid-cols-2">
                        <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-5">
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#718352]">
                            Address
                          </p>
                          <p className="mt-2 text-base font-semibold text-[#263624]">
                            {project?.address || "Address available on inquiry"}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7] p-5">
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#718352]">
                            City / Area
                          </p>
                          <p className="mt-2 text-base font-semibold text-[#263624]">
                            {project?.location || "Surat"}
                          </p>
                        </div>
                      </div>
                      <p className="mt-5 text-sm leading-7 text-[#5b6557] sm:text-base">
                        {project?.locationDescription ||
                          "Conveniently connected to daily essentials, major roads, and thriving residential corridors in Surat."}
                      </p>

                      <div className="mt-6 overflow-hidden rounded-2xl border border-[#e6e8df]">
                        <iframe
                          title="Project location map"
                          src={mapEmbedUrl}
                          className="h-[300px] w-full sm:h-[360px]"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "virtual-tour" ? (
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#263624] sm:text-3xl">
                        Virtual Tour
                      </h2>
                      {(() => {
                        const media = parseVideoMedia(virtualTour.url);
                        if (media.type === "video") {
                          return (
                            <div className="mt-5 overflow-hidden rounded-2xl border border-[#e6e8df] bg-black">
                              <video
                                src={media.src}
                                controls
                                playsInline
                                className="h-[280px] w-full object-contain sm:h-[420px]"
                              />
                            </div>
                          );
                        }
                        if (media.type === "iframe" && media.src) {
                          return (
                            <div className="mt-5 overflow-hidden rounded-2xl border border-[#e6e8df]">
                              <iframe
                                title={virtualTour.title}
                                src={media.src}
                                className="h-[280px] w-full sm:h-[420px]"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                              />
                            </div>
                          );
                        }
                        return (
                          <div className="mt-5 flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#cfd6c3] bg-[#fbfaf7] px-6 text-center">
                            <FiPlayCircle className="h-12 w-12 text-[#718352]" />
                            <p className="mt-4 font-serif text-2xl font-semibold text-[#263624]">
                              {virtualTour.title}
                            </p>
                            <p className="mt-2 max-w-xl text-sm leading-6 text-[#5b6557]">
                              {virtualTour.description}
                            </p>
                          </div>
                        );
                      })()}
                    </div>
                  ) : null}

                  {activeTab === "faq" ? (
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#263624] sm:text-3xl">
                        Frequently Asked Questions
                      </h2>
                      <div className="mt-5 space-y-3">
                        {faqItems.map((item, idx) => {
                          const isOpen = openFaqIndex === idx;
                          return (
                            <div
                              key={item.question}
                              className="overflow-hidden rounded-2xl border border-[#e6e8dc] bg-[#fbfaf7]"
                            >
                              <button
                                type="button"
                                onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                              >
                                <span className="text-base font-semibold text-[#263624]">
                                  {item.question}
                                </span>
                                <FiChevronDown
                                  className={`h-5 w-5 shrink-0 text-[#718352] transition-transform ${
                                    isOpen ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                              {isOpen && (
                                <p className="border-t border-[#eceee5] bg-white px-5 py-4 text-sm leading-7 text-[#5b6557]">
                                  {item.answer}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <aside className="rounded-[2rem] border border-[#e6e8df] bg-white p-6 shadow-[0_18px_50px_rgba(38,54,36,0.06)] sm:p-8 xl:sticky xl:top-28 xl:self-start">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#718352]">
                  {contactCard.developedByLabel}
                </p>
                <p className="mt-1.5 text-xl font-semibold text-[#263624]">
                  {contactCard.developedBy}
                </p>

                <div className="my-5 h-px bg-[#eceee5]" />

                <h3 className="font-serif text-2xl font-semibold text-[#263624]">
                  {contactCard.title}
                </h3>

                <form onSubmit={handleLeadSubmit} className="mt-5 space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={leadForm.name}
                    onChange={handleLeadChange}
                    placeholder="Your Full Name"
                    className="w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder:text-[#869081] focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
                    disabled={submittingLead}
                  />

                  <input
                    type="tel"
                    name="mobile"
                    value={leadForm.mobile}
                    onChange={handleLeadChange}
                    placeholder="10-Digit Mobile Number"
                    className="w-full rounded-xl border border-[#dce0d5] bg-[#fbfaf7] px-4 py-3 text-sm text-[#263624] placeholder:text-[#869081] focus:border-[#718352] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#718352]/10"
                    disabled={submittingLead}
                  />

                  <button
                    type="submit"
                    disabled={submittingLead}
                    className="w-full rounded-xl bg-[#354632] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#354632]/15 transition hover:bg-[#263624] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submittingLead ? "Submitting..." : contactCard.buttonLabel}
                  </button>
                </form>

                <p className="mt-4 text-center text-xs font-medium text-[#687064]">
                  {contactCard.note}
                </p>
              </aside>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
