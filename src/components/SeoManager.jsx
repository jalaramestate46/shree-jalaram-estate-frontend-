import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  buildProjectPath,
  buildPropertyPath,
  extractPropertyId,
  formatPrice,
  getSiteUrl,
  toAbsoluteUrl,
  truncateMeta,
} from "@/utils/seo";
import {
  HOME_FAQS,
  ROUTE_SEO_MAP,
  SITE_INFO,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
} from "@/data/seoCatalog";
import { API_BASE_URL } from "@/utils/api";

const SITE_URL = getSiteUrl();
const ORGANIZATION_NAME = SITE_INFO.organizationName;
const DEFAULT_IMAGE = SITE_INFO.defaultImage;
const DEFAULT_TITLE = SITE_INFO.organizationName;
const DEFAULT_DESCRIPTION = SITE_INFO.defaultDescription;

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

function createWebPageJsonLd(meta) {
  return {
    "@context": "https://schema.org",
    "@type": meta.schemaType || "WebPage",
    name: meta.title,
    description: meta.description,
    url: meta.canonical,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: meta.image,
    },
  };
}

function createSearchPageMeta(pathname, search) {
  const params = new URLSearchParams(search);
  const query = params.get("q")?.trim() || "";
  const locationQuery = params.get("location")?.trim() || "";
  const activeTerm = query || locationQuery;
  const hasFilterParams = Boolean(query || locationQuery || params.toString());
  const baseRoute = ROUTE_SEO_MAP[pathname];

  return {
    ...baseRoute,
    title: activeTerm
      ? `${activeTerm} Properties for Sale & Rent in Surat`
      : baseRoute.title,
    description: activeTerm
      ? truncateMeta(
          `Browse verified flats, bungalows, NA plots, shops, and commercial spaces in ${activeTerm}, Surat with RERA advisory from ${ORGANIZATION_NAME}.`
        )
      : baseRoute.description,
    keywords: activeTerm
      ? `${activeTerm} properties Surat, flats in ${activeTerm}, plots in ${activeTerm}, ${baseRoute.keywords}`
      : baseRoute.keywords,
    canonical: `${SITE_URL}${pathname}`,
    robots: hasFilterParams ? "noindex,follow" : "index,follow",
    pageType: "search",
    schemaType: "SearchResultsPage",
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
      property?.location ? `in ${property.location}` : "in Surat",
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
      keywords: [
        property?.title,
        property?.location,
        property?.propertyType,
        property?.subCategory,
        property?.transactionType ? `${property.transactionType} property Surat` : "",
        "Shree Jalaram Estate Agency",
      ]
        .filter(Boolean)
        .join(", "),
      canonical: `${SITE_URL}${canonicalPath}`,
      image: toAbsoluteUrl(property?.images?.[0] || DEFAULT_IMAGE),
      imageAlt: `${property?.title || "Property"} in ${property?.location || "Surat"}`,
      robots: "index,follow",
      pageType: "property",
      schemaType: "RealEstateListing",
      breadcrumbItems: [
        { name: "Home", url: `${SITE_URL}/` },
        {
          name:
            String(property?.propertyType || "").toLowerCase() === "commercial"
              ? "Commercial"
              : "Residential",
          url: `${SITE_URL}/${
            String(property?.propertyType || "").toLowerCase() === "commercial"
              ? "commercial"
              : "residential"
          }`,
        },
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
        project?.status === "COMPLETED" ? "Completed RERA project in Surat" : "Ongoing RERA project in Surat",
      ]
        .filter(Boolean)
        .join(". ")
    );

    return {
      title: `${project?.title || "Project"} in ${project?.location || "Surat"}`,
      description: description || DEFAULT_DESCRIPTION,
      keywords: [
        project?.title,
        project?.location,
        project?.projectType,
        "RERA project Surat",
        "Shree Jalaram Estate Agency",
      ]
        .filter(Boolean)
        .join(", "),
      canonical: `${SITE_URL}${canonicalPath}`,
      image: toAbsoluteUrl(project?.images?.[0] || DEFAULT_IMAGE),
      imageAlt: `${project?.title || "Project"} in ${project?.location || "Surat"}`,
      robots: "index,follow",
      pageType: "project",
      schemaType: "Place",
      breadcrumbItems: [
        { name: "Home", url: `${SITE_URL}/` },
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

  const staticMeta = ROUTE_SEO_MAP[pathname];

  if (staticMeta) {
    const canonicalPath = pathname === "/" ? "/" : pathname;
    return {
      ...staticMeta,
      canonical: `${SITE_URL}${canonicalPath}`,
      robots: "index,follow",
      image: toAbsoluteUrl(DEFAULT_IMAGE),
      imageAlt: `${ORGANIZATION_NAME} - Real Estate Advisor in Surat`,
      breadcrumbItems: [
        { name: "Home", url: `${SITE_URL}/` },
        ...(pathname === "/" ? [] : [{ name: staticMeta.heading || staticMeta.title, url: `${SITE_URL}${pathname}` }]),
      ],
    };
  }

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    keywords: SITE_INFO.defaultKeywords,
    canonical: `${SITE_URL}${pathname}`,
    robots: "noindex,follow",
    image: toAbsoluteUrl(DEFAULT_IMAGE),
    imageAlt: ORGANIZATION_NAME,
    pageType: "website",
    schemaType: "WebPage",
    breadcrumbItems: [{ name: "Home", url: `${SITE_URL}/` }],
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
      datePosted: property?.createdAt || undefined,
      image: property?.images?.map((item) => toAbsoluteUrl(item)) || [meta.image],
      broker: { "@id": `${SITE_URL}/#organization` },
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
            url: meta.canonical,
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
      meta.title === DEFAULT_TITLE || meta.title?.includes(DEFAULT_TITLE)
        ? meta.title
        : `${meta.title} | ${DEFAULT_TITLE}`;

    document.title = fullTitle;

    ensureMetaTag("description").setAttribute("content", meta.description);
    ensureMetaTag("keywords").setAttribute("content", meta.keywords || SITE_INFO.defaultKeywords);
    ensureMetaTag("author").setAttribute("content", ORGANIZATION_NAME);
    ensureMetaTag("robots").setAttribute("content", meta.robots);
    ensureMetaTag("googlebot").setAttribute("content", meta.robots);
    ensureMetaTag("geo.region").setAttribute("content", "IN-GJ");
    ensureMetaTag("geo.placename").setAttribute("content", "Surat, Gujarat");
    ensureMetaTag("geo.position").setAttribute(
      "content",
      `${SITE_INFO.geo.latitude};${SITE_INFO.geo.longitude}`
    );
    ensureMetaTag("ICBM").setAttribute(
      "content",
      `${SITE_INFO.geo.latitude}, ${SITE_INFO.geo.longitude}`
    );

    ensureMetaTag("og:type", "property").setAttribute(
      "content",
      meta.pageType === "article" ? "article" : "website"
    );
    ensureMetaTag("og:site_name", "property").setAttribute("content", ORGANIZATION_NAME);
    ensureMetaTag("og:title", "property").setAttribute("content", fullTitle);
    ensureMetaTag("og:description", "property").setAttribute("content", meta.description);
    ensureMetaTag("og:url", "property").setAttribute("content", meta.canonical);
    ensureMetaTag("og:image", "property").setAttribute("content", meta.image);
    ensureMetaTag("og:image:alt", "property").setAttribute(
      "content",
      meta.imageAlt || ORGANIZATION_NAME
    );
    ensureMetaTag("og:locale", "property").setAttribute("content", "en_IN");

    ensureMetaTag("twitter:card").setAttribute("content", "summary_large_image");
    ensureMetaTag("twitter:title").setAttribute("content", fullTitle);
    ensureMetaTag("twitter:description").setAttribute("content", meta.description);
    ensureMetaTag("twitter:image").setAttribute("content", meta.image);
    ensureMetaTag("twitter:url").setAttribute("content", meta.canonical);

    ensureLinkTag("canonical").setAttribute("href", meta.canonical);

    setJsonLd("organization", buildOrganizationJsonLd(SITE_URL));
    setJsonLd("webpage", createPageSpecificJsonLd({ ...meta, title: fullTitle }));

    if (meta.breadcrumbItems?.length > 1) {
      setJsonLd("breadcrumb", buildBreadcrumbJsonLd(meta.breadcrumbItems));
    } else {
      clearJsonLd("breadcrumb");
    }

    if (location.pathname === "/") {
      setJsonLd("website", buildWebsiteJsonLd(SITE_URL));
    } else {
      clearJsonLd("website");
    }

    if (location.pathname === "/") {
      const homeFaqSchema = buildFaqJsonLd(HOME_FAQS);
      if (homeFaqSchema) {
        setJsonLd("faq", homeFaqSchema);
      }
    } else if (meta.pageType === "project") {
      const faqJsonLd = buildFaqJsonLd(meta.entity?.faqs || []);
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
