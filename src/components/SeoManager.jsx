import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  buildProjectPath,
  buildPropertyPath,
  extractPropertyId,
  formatPrice,
  getSiteUrl,
  stripHtml,
  toAbsoluteUrl,
  truncateMeta,
} from "@/utils/seo";

const SITE_URL = getSiteUrl();
const API_BASE_URL = import.meta.env.VITE_BACKEND_API || "/api";
const ORGANIZATION_NAME = "Shree Jalaram Estate Agency";
const DEFAULT_IMAGE = "/Logo.png";
const CONTACT_PHONE = "+91-98980-82218";
const DEFAULT_TITLE = "Shree Jalaram Estate Agency";
const DEFAULT_DESCRIPTION =
  "Shree Jalaram Estate Agency helps you find residential and commercial properties, premium projects, and trusted real estate guidance in Surat.";

const routeSeoMap = {
  "/": {
    title: "Property Dealer & Real Estate Agency in Surat | Residential & Commercial Properties",
    description:
      "Shree Jalaram Estate Agency is the leading property dealer in Surat. Explore premium residential plots, commercial shops, apartments, bungalows & RERA-approved investment options in Adajan, Jahangirabad, and prime areas of Surat.",
    pageType: "website",
    priority: "1.0",
  },
  "/projects": {
    title: "New & Upcoming Real Estate Projects in Surat | Shree Jalaram",
    description:
      "Discover premium ongoing and completed real estate projects in Surat. Browse RERA-verified residential communities, plotted developments, bungalow designs, and commercial business hubs with site layouts and amenities.",
    pageType: "collection",
  },
  "/aboutus": {
    title: "About Shree Jalaram Estate Agency | Top Property Advisors in Surat",
    description:
      "Since 2007, Shree Jalaram Estate Agency has been a trusted property advisor in Surat. Learn about our 14+ years of expertise in industrial, residential, and commercial land consulting.",
    pageType: "about",
  },
  "/contactus": {
    title: "Contact Shree Jalaram Estate Agency | Property Consultation Surat",
    description:
      "Get in touch with Shree Jalaram Estate Agency for site visits, property bookings, and expert advisory in Surat. Visit our office in Adajan or call +91-98980-82218.",
    pageType: "contact",
  },
  "/search": {
    title: "Properties for Sale & Rent in Surat | Advanced Search Finder",
    description:
      "Use our real estate search tool to find verified residential plots, apartments, offices, and retail shops for buy or rent in Surat's most popular neighborhoods.",
    pageType: "search",
  },
  "/residential": {
    title: "Residential Properties, Apartments & Plots for Sale in Surat",
    description:
      "Browse top-rated residential properties in Surat including affordable flats, premium luxury bungalows, and open residential NA-approved plots in Jahangirabad, Adajan, and Ugat Canal Road.",
    pageType: "collection",
  },
  "/commercial": {
    title: "Commercial Shops, Offices & Showrooms for Sale & Rent in Surat",
    description:
      "Explore prime commercial real estate in Surat. Buy or lease high-visibility retail shops, modern corporate offices, and business showrooms in premium complexes.",
    pageType: "collection",
  },
  "/reviews": {
    title: "Client Reviews & Testimonials | Shree Jalaram Estate Agency",
    description:
      "Read verified customer reviews and investment testimonials from property buyers, landowners, and home purchasers who worked with Shree Jalaram Estate Agency in Surat.",
    pageType: "collection",
  },
};

function ensureMetaTag(name, attributeName = "name") {
  const selector = `meta[${attributeName}='${name}']`;
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attributeName, name);
    document.head.appendChild(tag);
  }

  return tag;
}

function ensureLinkTag(rel) {
  const selector = `link[rel='${rel}']`;
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.appendChild(tag);
  }

  return tag;
}

function ensureJsonLdTag(id) {
  let scriptTag = document.head.querySelector(`script[data-seo='${id}']`);

  if (!scriptTag) {
    scriptTag = document.createElement("script");
    scriptTag.setAttribute("type", "application/ld+json");
    scriptTag.setAttribute("data-seo", id);
    document.head.appendChild(scriptTag);
  }

  return scriptTag;
}

function setJsonLd(id, value) {
  const tag = ensureJsonLdTag(id);
  tag.textContent = JSON.stringify(value);
}

function clearJsonLd(id) {
  const tag = document.head.querySelector(`script[data-seo='${id}']`);
  if (tag) {
    tag.remove();
  }
}

function createOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: ORGANIZATION_NAME,
    url: SITE_URL,
    logo: toAbsoluteUrl(DEFAULT_IMAGE),
    telephone: CONTACT_PHONE,
    areaServed: "Surat, Gujarat, India",
    address: {
      "@type": "PostalAddress",
      streetAddress: "117, Mahalaxmi Square, Near L.P Savani Circle, Adajan",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      postalCode: "395009",
      addressCountry: "IN",
    },
  };
}

function createBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function createWebPageJsonLd(meta) {
  return {
    "@context": "https://schema.org",
    "@type": meta.schemaType || "WebPage",
    name: meta.title,
    description: meta.description,
    url: meta.canonical,
    inLanguage: "en-IN",
    isPartOf: {
      "@type": "WebSite",
      name: ORGANIZATION_NAME,
      url: SITE_URL,
    },
    primaryImageOfPage: meta.image,
  };
}

function createSearchPageMeta(pathname, search) {
  const params = new URLSearchParams(search);
  const query = params.get("q")?.trim() || "";
  const hasQuery = query.length > 0;

  return {
    ...routeSeoMap[pathname],
    title: hasQuery
      ? `${query} Properties In Surat`
      : routeSeoMap[pathname].title,
    description: hasQuery
      ? truncateMeta(
          `Search results for ${query} properties in Surat with filters for residential, commercial, buy, rent, BHK, and location.`
        )
      : routeSeoMap[pathname].description,
    canonical: `${SITE_URL}${pathname}`,
    robots: hasQuery ? "noindex,follow" : "index,follow",
    pageType: "search",
  };
}

async function fetchJson(url) {
  const response = await fetch(url, { credentials: "include" });

  if (!response.ok) {
    throw new Error(`Failed to fetch SEO data from ${url}`);
  }

  return response.json();
}

async function buildDynamicMeta(pathname) {
  if (pathname.startsWith("/property/")) {
    const propertyId = extractPropertyId(pathname.split("/property/")[1]);

    if (!propertyId) {
      return null;
    }

    const response = await fetchJson(`${API_BASE_URL}/properties/${propertyId}`);
    const property = response?.data;

    if (!property) {
      return null;
    }

    const titleParts = [
      property?.title,
      property?.location ? `in ${property.location}` : "",
      property?.transactionType ? `for ${property.transactionType}` : "",
    ].filter(Boolean);
    const description = truncateMeta(
      [
        property?.description,
        property?.subCategory,
        property?.propertyType,
        property?.address,
        property?.location,
        formatPrice(property?.price),
      ]
        .filter(Boolean)
        .join(". ")
    );
    const canonicalPath = buildPropertyPath(property);

    return {
      title: titleParts.join(" "),
      description: description || DEFAULT_DESCRIPTION,
      canonical: `${SITE_URL}${canonicalPath}`,
      image: toAbsoluteUrl(property?.images?.[0] || DEFAULT_IMAGE),
      robots: "index,follow",
      pageType: "property",
      schemaType: "WebPage",
      breadcrumbItems: [
        { name: "Home", url: SITE_URL },
        { name: "Search", url: `${SITE_URL}/search` },
        { name: property?.title || "Property Details", url: `${SITE_URL}${canonicalPath}` },
      ],
      entity: property,
    };
  }

  if (pathname.startsWith("/project/")) {
    const slug = pathname.split("/project/")[1];

    if (!slug) {
      return null;
    }

    const response = await fetchJson(`${API_BASE_URL}/projects/${slug}`);
    const project = response?.data;

    if (!project) {
      return null;
    }

    const canonicalPath = buildProjectPath(project);
    const description = truncateMeta(
      [
        project?.description,
        project?.location,
        project?.address,
        project?.status === "COMPLETED" ? "Completed project" : "Ongoing project",
      ]
        .filter(Boolean)
        .join(". ")
    );

    return {
      title: `${project?.title || "Project"} In ${project?.location || "Surat"}`,
      description: description || DEFAULT_DESCRIPTION,
      canonical: `${SITE_URL}${canonicalPath}`,
      image: toAbsoluteUrl(project?.images?.[0] || DEFAULT_IMAGE),
      robots: "index,follow",
      pageType: "project",
      schemaType: "WebPage",
      breadcrumbItems: [
        { name: "Home", url: SITE_URL },
        { name: "Projects", url: `${SITE_URL}/projects` },
        { name: project?.title || "Project Details", url: `${SITE_URL}${canonicalPath}` },
      ],
      entity: project,
    };
  }

  return null;
}

function getStaticMeta(pathname, search) {
  if (pathname === "/search") {
    return createSearchPageMeta(pathname, search);
  }

  const staticMeta = routeSeoMap[pathname];

  if (staticMeta) {
    return {
      ...staticMeta,
      canonical: `${SITE_URL}${pathname}`,
      robots: "index,follow",
      image: toAbsoluteUrl(DEFAULT_IMAGE),
      breadcrumbItems: [
        { name: "Home", url: SITE_URL },
        ...(pathname === "/" ? [] : [{ name: staticMeta.title, url: `${SITE_URL}${pathname}` }]),
      ],
    };
  }

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonical: `${SITE_URL}${pathname}`,
    robots: "noindex,follow",
    image: toAbsoluteUrl(DEFAULT_IMAGE),
    pageType: "website",
    breadcrumbItems: [
      { name: "Home", url: SITE_URL },
    ],
  };
}

function createPageSpecificJsonLd(meta) {
  if (meta.pageType === "property" && meta.entity) {
    const property = meta.entity;

    return {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      name: property?.title,
      description: meta.description,
      url: meta.canonical,
      image: property?.images?.map((item) => toAbsoluteUrl(item)) || [meta.image],
      address: {
        "@type": "PostalAddress",
        streetAddress: property?.address,
        addressLocality: property?.location || "Surat",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      floorSize: property?.sqt
        ? {
            "@type": "QuantitativeValue",
            value: property.sqt,
            unitCode: "FTK",
          }
        : undefined,
      numberOfRooms: property?.bedrooms || undefined,
      offers: property?.price
        ? {
            "@type": "Offer",
            priceCurrency: "INR",
            price: property.price,
            availability: "https://schema.org/InStock",
          }
        : undefined,
    };
  }

  if (meta.pageType === "project" && meta.entity) {
    const project = meta.entity;

    return {
      "@context": "https://schema.org",
      "@type": "Place",
      name: project?.title,
      description: meta.description,
      url: meta.canonical,
      image: project?.images?.map((item) => toAbsoluteUrl(item)) || [meta.image],
      address: {
        "@type": "PostalAddress",
        streetAddress: project?.address,
        addressLocality: project?.location || "Surat",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
    };
  }

  return createWebPageJsonLd(meta);
}

function createFaqJsonLd(faqs = []) {
  const validFaqs = faqs.filter((item) => item?.question && item?.answer);

  if (!validFaqs.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripHtml(item.answer),
      },
    })),
  };
}

export default function SeoManager() {
  const location = useLocation();
  const [dynamicMeta, setDynamicMeta] = useState(null);
  const [seoSettings, setSeoSettings] = useState(null);

  useEffect(() => {
    let isActive = true;

    fetchJson(`${API_BASE_URL}/content/seo`)
      .then((response) => {
        if (isActive) {
          setSeoSettings(response?.data || null);
        }
      })
      .catch(() => {
        if (isActive) {
          setSeoSettings(null);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    let isActive = true;

    setDynamicMeta(null);

    buildDynamicMeta(location.pathname)
      .then((meta) => {
        if (isActive) {
          setDynamicMeta(meta);
        }
      })
      .catch(() => {
        if (isActive) {
          setDynamicMeta(null);
        }
      });

    return () => {
      isActive = false;
    };
  }, [location.pathname]);

  const meta = useMemo(() => {
    const base = getStaticMeta(location.pathname, location.search);
    const pathnameKey = location.pathname === "/" ? "home" : location.pathname.replace(/^\//, "");
    const managedMeta = seoSettings?.[pathnameKey];
    const mergedBase = managedMeta
      ? {
          ...base,
          title: managedMeta.title || base.title,
          description: managedMeta.description || base.description,
        }
      : base;
    return dynamicMeta ? { ...mergedBase, ...dynamicMeta } : mergedBase;
  }, [dynamicMeta, location.pathname, location.search, seoSettings]);

  useEffect(() => {
    const fullTitle =
      meta.title === DEFAULT_TITLE ? DEFAULT_TITLE : `${meta.title} | ${DEFAULT_TITLE}`;

    document.title = fullTitle;

    ensureMetaTag("description").setAttribute("content", meta.description);
    ensureMetaTag("robots").setAttribute("content", meta.robots);
    ensureMetaTag("googlebot").setAttribute("content", meta.robots);
    ensureMetaTag("og:type", "property").setAttribute(
      "content",
      meta.pageType === "article" ? "article" : "website"
    );
    ensureMetaTag("og:site_name", "property").setAttribute("content", ORGANIZATION_NAME);
    ensureMetaTag("og:title", "property").setAttribute("content", fullTitle);
    ensureMetaTag("og:description", "property").setAttribute("content", meta.description);
    ensureMetaTag("og:url", "property").setAttribute("content", meta.canonical);
    ensureMetaTag("og:image", "property").setAttribute("content", meta.image);
    ensureMetaTag("og:locale", "property").setAttribute("content", "en_IN");
    ensureMetaTag("twitter:card").setAttribute("content", "summary_large_image");
    ensureMetaTag("twitter:title").setAttribute("content", fullTitle);
    ensureMetaTag("twitter:description").setAttribute("content", meta.description);
    ensureMetaTag("twitter:image").setAttribute("content", meta.image);
    ensureMetaTag("twitter:url").setAttribute("content", meta.canonical);

    ensureLinkTag("canonical").setAttribute("href", meta.canonical);

    setJsonLd("organization", createOrganizationJsonLd());
    setJsonLd("webpage", createPageSpecificJsonLd({ ...meta, title: fullTitle }));

    if (meta.breadcrumbItems?.length > 1) {
      setJsonLd("breadcrumb", createBreadcrumbJsonLd(meta.breadcrumbItems));
    } else {
      clearJsonLd("breadcrumb");
    }

    if (location.pathname === "/") {
      setJsonLd("website", {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: ORGANIZATION_NAME,
        url: SITE_URL,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      });
    } else {
      clearJsonLd("website");
    }

    if (meta.pageType === "project") {
      const faqJsonLd = createFaqJsonLd(meta.entity?.faqs || []);
      if (faqJsonLd) {
        setJsonLd("faq", faqJsonLd);
      } else {
        clearJsonLd("faq");
      }
    } else {
      clearJsonLd("faq");
    }
  }, [location.pathname, meta]);

  return null;
}
