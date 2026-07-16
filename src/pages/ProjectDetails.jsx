import { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import {
  FiArrowLeft,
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

const api = new Service();

const defaultInquirySettings = {
  developedByLabel: "Developed by",
  developedByDefault: "Shree Jalaram Estate Agency",
  cardTitle: "Please share your contact",
  buttonLabel: "Get Offer",
  note: "Limited time offers available",
};

export default function ProjectDetails() {
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState(null);
  const [inquirySettings, setInquirySettings] = useState(defaultInquirySettings);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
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
      } catch (error) {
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
    const list = Array.isArray(project?.images) && project.images.length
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
      label: "Status",
      value: project?.status
        ? project.status.charAt(0) + project.status.slice(1).toLowerCase()
        : "Available",
    },
    {
      label: "Location",
      value: project?.location || "Surat",
    },
    {
      label: "Project Type",
      value: project?.projectType || "Premium Development",
    },
  ];

  const projectAmenities = useMemo(() => {
    if (Array.isArray(project?.amenities) && project.amenities.length) {
      return project.amenities;
    }

    return [
      "Attractive entrance",
      "Well-planned internal roads",
      "Street lights",
      "Clear-title guidance",
      "Growth-focused location",
      "Professional advisory support",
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
          "Yes. You can request a callback and our team will help coordinate the next steps.",
      },
    ];
  }, [project]);

  const overview = useMemo(() => {
    const fallbackStatus = project?.status === "COMPLETED" ? "Completed" : "Ongoing";

    return {
      heading: project?.overview?.heading || `About ${project?.title || "This Project"}`,
      highlight:
        project?.overview?.highlight
        || `Premium opportunity in ${project?.location || "Surat"} with strong presentation and guided support.`,
      projectArea: project?.overview?.projectArea || "Premium",
      configurations: project?.overview?.configurations || "Custom inquiry",
      reraStatus: project?.overview?.reraStatus || fallbackStatus,
    };
  }, [project]);

  const virtualTour = useMemo(() => {
    return {
      url: project?.virtualTourUrl || "",
      title: project?.virtualTourTitle || "Virtual tour can be added here",
      description:
        project?.virtualTourDescription
        || "When you have a walkthrough video or embedded media, we can connect it here in the same premium layout.",
    };
  }, [project]);

  const contactCard = useMemo(() => {
    return {
      developedByLabel: inquirySettings.developedByLabel || defaultInquirySettings.developedByLabel,
      developedBy: project?.developedBy || inquirySettings.developedByDefault || defaultInquirySettings.developedByDefault,
      title: project?.contactTitle || inquirySettings.cardTitle || defaultInquirySettings.cardTitle,
      note: project?.contactNote || inquirySettings.note || defaultInquirySettings.note,
      buttonLabel: project?.contactButtonLabel || inquirySettings.buttonLabel || defaultInquirySettings.buttonLabel,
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

    if (matchKey.includes("7 street") || matchKey.includes("7-street") || matchKey.includes("street bungalows")) {
      return "/7-street-bungalows-brochure.pdf";
    }

    return "/brochure.pdf";
  }, [project, projectSlug]);

  const mapQuery = useMemo(() => {
    const address = project?.address || "";
    const locationName = project?.location || "";
    const projectTitle = project?.title || "";
    const combined = [address, locationName, projectTitle, "Surat"]
      .filter(Boolean)
      .join(", ");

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
    } catch (error) {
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
      const isValidProjectId = /^[a-f0-9]{24}$/i.test(rawProjectId) || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawProjectId);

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
    } catch (error) {
      toast.error("Unable to submit your inquiry right now.");
    } finally {
      setSubmittingLead(false);
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]">
      <main className="page-container py-10 sm:py-12 lg:py-14">
        <div className="mb-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>

        {loading ? (
          <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <div className="h-10 w-40 animate-pulse rounded-full bg-slate-200" />
                <div className="h-14 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="h-8 w-full animate-pulse rounded bg-slate-100" />
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <div className="h-40 animate-pulse rounded-3xl bg-slate-100" />
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
              <div className="h-[420px] animate-pulse rounded-[2rem] bg-slate-200" />
              <div className="h-[420px] animate-pulse rounded-[2rem] bg-slate-100" />
            </div>
          </section>
        ) : !project ? (
          <Alert
            variant="info"
            title="Project not found"
            message="We could not load this project right now. Please try again or explore other projects."
            className="border border-blue-200 bg-blue-50 text-blue-900"
          />
        ) : (
          <section className="space-y-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-8">
                <div className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                  Home / Projects / {project?.title}
                </div>

                <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                  {project?.title}
                </h1>

                <p className="mt-4 flex items-start gap-2 text-lg leading-8 text-slate-600">
                  <FiMapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>
                    {project?.address}, {project?.location}
                  </span>
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-slate-950">
                    {project?.status === "COMPLETED" ? "Completed Project" : "Ongoing Project"}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">
                    Premium Project Showcase
                  </span>
                </div>
              </div>

              <aside className="rounded-[2rem] border border-blue-100 bg-[linear-gradient(180deg,#eef6ff_0%,#e8f1fb_100%)] p-6 shadow-[0_18px_45px_rgba(37,99,235,0.08)] sm:p-8">
                <p className="text-3xl font-black text-blue-800">Contact Us For Details</p>
                <p className="mt-3 text-base leading-7 text-blue-700/80">
                  Get complete project information, current availability, and guided support from our team.
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleBrochureDownload}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-blue-700"
                  >
                    <FiDownload className="h-5 w-5" />
                    Download Brochure
                  </button>
                  <Link
                    to="/contactus"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-4 text-base font-semibold text-blue-700 transition hover:bg-blue-50"
                  >
                    <FiPhoneCall className="h-5 w-5" />
                    Request A Call
                  </Link>
                </div>

                <p className="mt-4 text-sm font-medium text-blue-700/75">
                  Our advisors can help with pricing, site details, and next steps.
                </p>
              </aside>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
              <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
                <div className="relative h-[260px] bg-slate-200 sm:h-[420px]">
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
                        className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md transition hover:bg-white"
                        aria-label="Previous image"
                      >
                        <FiChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md transition hover:bg-white"
                        aria-label="Next image"
                      >
                        <FiChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  ) : null}
                </div>

                {images.length > 1 ? (
                  <div className="grid grid-cols-4 gap-3 border-t border-slate-100 p-4 sm:grid-cols-5">
                    {images.map((image, index) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setCurrentImageIndex(index)}
                        className={`overflow-hidden rounded-2xl border transition ${
                          currentImageIndex === index
                            ? "border-primary ring-2 ring-primary/30"
                            : "border-slate-200"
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

              <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-5">
                <div className="h-full overflow-hidden rounded-[1.5rem] bg-slate-100">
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
                  className="rounded-[1.6rem] border border-slate-200 bg-white px-6 py-5 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-3 text-2xl font-black text-slate-950">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] sm:p-8">
                <div className="flex flex-wrap gap-3 border-b border-slate-200 pb-5">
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
                      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                        activeTab === tab.id
                          ? "bg-blue-600 text-white"
                          : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="pt-6">
                  {activeTab === "overview" ? (
                    <div className="space-y-6">
                      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                        <h2 className="text-2xl font-black text-slate-950">
                          {overview.heading}
                        </h2>
                        <div
                          className="mt-4 space-y-4 text-base leading-8 text-slate-600"
                          dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(
                              project?.description || "Project description is not available."
                            ),
                          }}
                        />

                        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-base font-semibold text-amber-800">
                          {overview.highlight}
                        </div>

                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                          <div>
                            <p className="text-sm text-slate-500">Project Area</p>
                            <p className="mt-2 text-2xl font-black text-slate-950">{overview.projectArea}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-500">Configurations</p>
                            <p className="mt-2 text-2xl font-black text-slate-950">{overview.configurations}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-500">RERA / Status</p>
                            <p className="mt-2 text-2xl font-black text-slate-950">{overview.reraStatus}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "amenities" ? (
                    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                      <h2 className="text-2xl font-black text-slate-950">Amenities</h2>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {projectAmenities.map((item) => (
                          <div
                            key={item}
                            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-base font-medium text-slate-700"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "location" ? (
                    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                      <h2 className="text-2xl font-black text-slate-950">Project Location</h2>
                      <div className="mt-5 grid gap-4 md:grid-cols-2">
                        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                            Address
                          </p>
                          <p className="mt-3 text-lg font-semibold text-slate-900">
                            {project?.address || "Address not available"}
                          </p>
                        </div>
                        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                            City / Area
                          </p>
                          <p className="mt-3 text-lg font-semibold text-slate-900">
                            {project?.location || "Surat"}
                          </p>
                        </div>
                      </div>
                      <p className="mt-5 text-base leading-8 text-slate-600">
                        {project?.locationDescription || "This section keeps the location details easy to scan for users who want quick clarity before contacting your team."}
                      </p>

                      <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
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
                    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                      <h2 className="text-2xl font-black text-slate-950">Virtual Tour</h2>
                      {virtualTour.url ? (
                        <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-slate-200">
                          <iframe
                            title={virtualTour.title}
                            src={virtualTour.url}
                            className="h-[280px] w-full sm:h-[420px]"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <div className="mt-5 flex min-h-[280px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 px-6 text-center">
                          <FiPlayCircle className="h-14 w-14 text-primary" />
                          <p className="mt-4 text-xl font-bold text-slate-950">
                            {virtualTour.title}
                          </p>
                          <p className="mt-2 max-w-xl text-base leading-7 text-slate-600">
                            {virtualTour.description}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : null}

                  {activeTab === "faq" ? (
                    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                      <h2 className="text-2xl font-black text-slate-950">Frequently Asked Questions</h2>
                      <div className="mt-5 space-y-4">
                        {faqItems.map((item) => (
                          <div
                            key={item.question}
                            className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                          >
                            <p className="text-lg font-bold text-slate-950">{item.question}</p>
                            <p className="mt-2 text-base leading-7 text-slate-600">{item.answer}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] sm:p-8 xl:sticky xl:top-28 xl:self-start">
                <p className="text-sm text-slate-500">{contactCard.developedByLabel}</p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {contactCard.developedBy}
                </p>

                <div className="my-6 h-px bg-slate-200" />

                <h3 className="text-3xl font-black text-slate-950">{contactCard.title}</h3>

                <form onSubmit={handleLeadSubmit} className="mt-6 space-y-4">
                  <input
                    type="text"
                    name="name"
                    value={leadForm.name}
                    onChange={handleLeadChange}
                    placeholder="Name"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    disabled={submittingLead}
                  />

                  <input
                    type="tel"
                    name="mobile"
                    value={leadForm.mobile}
                    onChange={handleLeadChange}
                    placeholder="Mobile Number"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    disabled={submittingLead}
                  />

                  <button
                    type="submit"
                    disabled={submittingLead}
                    className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-xl font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submittingLead ? "Submitting..." : contactCard.buttonLabel}
                  </button>
                </form>

                <p className="mt-5 text-center text-sm font-medium text-slate-500">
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
