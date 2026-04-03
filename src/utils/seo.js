const FALLBACK_SITE_URL = "https://jalaramestate.com";

export function getSiteUrl() {
  return (import.meta.env.VITE_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, "");
}

export function createSlug(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function stripHtml(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateMeta(value = "", maxLength = 160) {
  const clean = stripHtml(value);

  if (clean.length <= maxLength) {
    return clean;
  }

  return `${clean.slice(0, Math.max(0, maxLength - 1)).trim()}...`;
}

export function toAbsoluteUrl(path = "/") {
  if (!path) {
    return `${getSiteUrl()}/`;
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildProjectPath(project = {}) {
  const slug = project?.slug || createSlug(project?.title) || project?._id;
  return slug ? `/project/${slug}` : "/projects";
}

export function buildPropertyPath(property = {}) {
  const propertyId = property?._id || "";
  const slug = createSlug(property?.title);
  const suffix = slug ? `-${slug}` : "";
  return propertyId ? `/property/${propertyId}${suffix}` : "/search";
}

export function extractPropertyId(value = "") {
  const match = String(value).match(/^([a-f0-9]{24})(?:-|$)/i);
  return match ? match[1] : "";
}

export function formatPrice(value) {
  const numeric = Number(value);

  if (!Number.isFinite(numeric) || numeric <= 0) {
    return "";
  }

  return `INR ${numeric.toLocaleString("en-IN")}`;
}
