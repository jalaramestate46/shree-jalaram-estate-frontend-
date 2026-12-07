import fs from "node:fs/promises";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import {
  HOME_FAQS,
  ROUTE_SEO_MAP,
  SITE_INFO,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  normalizeUrl,
  stripHtmlPlain,
} from "../src/data/seoCatalog.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const defaultSiteUrl = SITE_INFO.fallbackSiteUrl;

const fallbackRoutes = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/residential", changefreq: "daily", priority: "0.9" },
  { path: "/commercial", changefreq: "daily", priority: "0.9" },
  { path: "/projects", changefreq: "weekly", priority: "0.9" },
  { path: "/search", changefreq: "daily", priority: "0.8" },
  { path: "/aboutus", changefreq: "monthly", priority: "0.8" },
  { path: "/contactus", changefreq: "monthly", priority: "0.8" },
  { path: "/reviews", changefreq: "weekly", priority: "0.7" },
];

function escapeHtmlAttr(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeXml(value = "") {
  return escapeHtmlAttr(value).replace(/'/g, "&apos;");
}

function truncateText(value = "", maxLength = 160) {
  const clean = stripHtmlPlain(value);
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, Math.max(0, maxLength - 1)).trim()}...`;
}

function safeJsonLdString(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function parseEnvFile(content = "") {
  return content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .reduce((acc, line) => {
      const separatorIndex = line.indexOf("=");
      if (separatorIndex === -1) return acc;
      const key = line.slice(0, separatorIndex).trim();
      const value = line.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, "");
      acc[key] = value;
      return acc;
    }, {});
}

async function readFrontendEnv() {
  try {
    const envContent = await fs.readFile(path.join(rootDir, ".env"), "utf8");
    return parseEnvFile(envContent);
  } catch {
    return {};
  }
}

function getMimeType(filePath) {
  if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
  if (filePath.endsWith(".js")) return "application/javascript; charset=utf-8";
  if (filePath.endsWith(".css")) return "text/css; charset=utf-8";
  if (filePath.endsWith(".json")) return "application/json; charset=utf-8";
  if (filePath.endsWith(".svg")) return "image/svg+xml";
  if (filePath.endsWith(".png")) return "image/png";
  if (filePath.endsWith(".jpg") || filePath.endsWith(".jpeg")) return "image/jpeg";
  if (filePath.endsWith(".webp")) return "image/webp";
  if (filePath.endsWith(".ico")) return "image/x-icon";
  if (filePath.endsWith(".xml")) return "application/xml; charset=utf-8";
  if (filePath.endsWith(".txt")) return "text/plain; charset=utf-8";
  return "application/octet-stream";
}

async function readFileSafe(filePath) {
  try {
    return await fs.readFile(filePath);
  } catch {
    return null;
  }
}

function createStaticServer() {
  return http.createServer(async (req, res) => {
    const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
    const normalized = reqPath === "/" ? "/index.html" : reqPath;

    const candidates = [
      path.join(distDir, normalized),
      path.join(distDir, normalized, "index.html"),
    ];

    let data = null;
    let servedPath = "";

    for (const candidate of candidates) {
      data = await readFileSafe(candidate);
      if (data) {
        servedPath = candidate;
        break;
      }
    }

    if (!data) {
      servedPath = path.join(distDir, "index.html");
      data = await fs.readFile(servedPath);
    }

    res.writeHead(200, {
      "Content-Type": getMimeType(servedPath),
      "Cache-Control": "no-store",
    });
    res.end(data);
  });
}

function buildRouteHeadPayload(entry, siteUrl) {
  const base = siteUrl.replace(/\/+$/, "");
  const routePath = entry.path || "/";
  const canonicalUrl = routePath === "/" ? `${base}/` : `${base}${routePath}`;
  const staticDef = ROUTE_SEO_MAP[routePath];

  let title;
  let description;
  let keywords;
  let image;
  let imageAlt;
  let breadcrumbs;
  let pageJsonLd;
  let faqJsonLd = null;

  if (staticDef) {
    title = staticDef.title.includes(SITE_INFO.organizationName)
      ? staticDef.title
      : `${staticDef.title} | ${SITE_INFO.organizationName}`;
    description = staticDef.description;
    keywords = staticDef.keywords;
    image = normalizeUrl(base, SITE_INFO.defaultImage);
    imageAlt = `${SITE_INFO.organizationName} - Real Estate Advisor in Surat`;
    breadcrumbs =
      routePath === "/"
        ? null
        : [
            { name: "Home", url: `${base}/` },
            { name: staticDef.heading || staticDef.title, url: canonicalUrl },
          ];
    pageJsonLd = {
      "@context": "https://schema.org",
      "@type": staticDef.schemaType || "WebPage",
      name: title,
      description,
      url: canonicalUrl,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${base}/#website` },
      about: { "@id": `${base}/#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: image },
    };

    if (routePath === "/") {
      faqJsonLd = buildFaqJsonLd(HOME_FAQS);
    }
  } else if (entry.type === "project") {
    title = `${entry.title || "Project"} in ${entry.location || "Surat"} | ${SITE_INFO.organizationName}`;
    description =
      truncateText(
        [
          entry.description,
          entry.location,
          entry.address,
          entry.status === "COMPLETED" ? "Completed RERA project in Surat" : "Ongoing RERA project in Surat",
        ]
          .filter(Boolean)
          .join(". ")
      ) || SITE_INFO.defaultDescription;
    keywords = [entry.title, entry.location, entry.projectType, "RERA project Surat", SITE_INFO.organizationName]
      .filter(Boolean)
      .join(", ");
    image = normalizeUrl(base, entry.image || SITE_INFO.defaultImage);
    imageAlt = `${entry.title || "Project"} in ${entry.location || "Surat"}`;
    breadcrumbs = [
      { name: "Home", url: `${base}/` },
      { name: "Projects", url: `${base}/projects` },
      { name: entry.title || "Project Details", url: canonicalUrl },
    ];
    pageJsonLd = {
      "@context": "https://schema.org",
      "@type": "Place",
      name: entry.title,
      description,
      url: canonicalUrl,
      image: (entry.images?.length ? entry.images : [image]).map((img) => normalizeUrl(base, img)),
      address: {
        "@type": "PostalAddress",
        streetAddress: entry.address,
        addressLocality: entry.location || "Surat",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
    };
    faqJsonLd = buildFaqJsonLd(entry.faqs || []);
  } else {
    const titleParts = [
      entry.title || "Property",
      entry.location ? `in ${entry.location}` : "in Surat",
      entry.transactionType ? `for ${entry.transactionType}` : "",
    ].filter(Boolean);
    title = `${titleParts.join(" ")} | ${SITE_INFO.organizationName}`;
    description =
      truncateText(
        [
          entry.description,
          entry.subCategory,
          entry.propertyType,
          entry.address,
          entry.location,
          entry.price ? `INR ${Number(entry.price).toLocaleString("en-IN")}` : "",
        ]
          .filter(Boolean)
          .join(". ")
      ) || SITE_INFO.defaultDescription;
    keywords = [
      entry.title,
      entry.location,
      entry.propertyType,
      entry.subCategory,
      entry.transactionType ? `${entry.transactionType} property Surat` : "",
      SITE_INFO.organizationName,
    ]
      .filter(Boolean)
      .join(", ");
    image = normalizeUrl(base, entry.image || SITE_INFO.defaultImage);
    imageAlt = `${entry.title || "Property"} in ${entry.location || "Surat"}`;
    const isCommercial = String(entry.propertyType || "").toLowerCase() === "commercial";
    breadcrumbs = [
      { name: "Home", url: `${base}/` },
      {
        name: isCommercial ? "Commercial" : "Residential",
        url: `${base}/${isCommercial ? "commercial" : "residential"}`,
      },
      { name: entry.title || "Property Details", url: canonicalUrl },
    ];
    pageJsonLd = {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      name: entry.title,
      description,
      url: canonicalUrl,
      image: (entry.images?.length ? entry.images : [image]).map((img) => normalizeUrl(base, img)),
      broker: { "@id": `${base}/#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: entry.address,
        addressLocality: entry.location || "Surat",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      floorSize: entry.sqt
        ? {
            "@type": "QuantitativeValue",
            value: entry.sqt,
            unitCode: "FTK",
          }
        : undefined,
      numberOfRooms: entry.bedrooms || undefined,
      offers: entry.price
        ? {
            "@type": "Offer",
            priceCurrency: "INR",
            price: entry.price,
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          }
        : undefined,
    };
  }

  const schemas = [
    { id: "organization", data: buildOrganizationJsonLd(base) },
    { id: "webpage", data: pageJsonLd },
  ];

  if (routePath === "/") {
    schemas.push({ id: "website", data: buildWebsiteJsonLd(base) });
  }
  if (breadcrumbs) {
    schemas.push({ id: "breadcrumb", data: buildBreadcrumbJsonLd(breadcrumbs) });
  }
  if (faqJsonLd) {
    schemas.push({ id: "faq", data: faqJsonLd });
  }

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    image,
    imageAlt,
    schemas,
  };
}

function injectRouteSeoIntoHtml(baseHtml, entry, siteUrl) {
  const meta = buildRouteHeadPayload(entry, siteUrl);

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtmlAttr(meta.canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtmlAttr(meta.image)}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.imageAlt)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtmlAttr(meta.image)}" />`
    )
    .replace(
      /<script\s+type="application\/ld\+json"\s+data-seo="base-graph">[\s\S]*?<\/script>/i,
      meta.schemas
        .map(
          (item) =>
            `<script type="application/ld+json" data-seo="${item.id}">${safeJsonLdString(item.data)}</script>`
        )
        .join("\n  ")
    );

  return html;
}

async function writeSnapshot(route, html) {
  if (route === "/") {
    await fs.writeFile(path.join(distDir, "index.html"), html, "utf8");
    return;
  }

  const outputDir = path.join(distDir, route.slice(1));
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(path.join(outputDir, "index.html"), html, "utf8");
}

async function createStaticSeoSnapshots(routeEntries, siteUrl) {
  const baseHtml = await fs.readFile(path.join(distDir, "index.html"), "utf8");

  for (const entry of routeEntries) {
    const routeHtml = injectRouteSeoIntoHtml(baseHtml, entry, siteUrl);
    await writeSnapshot(entry.path, routeHtml);
    console.log(`Prepared static SEO snapshot: ${entry.path}`);
  }
}

async function fetchSeoRoutes(apiBaseUrl) {
  if (!apiBaseUrl) {
    return fallbackRoutes;
  }

  const seoUrl = `${apiBaseUrl.replace(/\/+$/, "")}/seo/routes`;

  try {
    const response = await fetch(seoUrl);

    if (!response.ok) {
      throw new Error(`SEO route manifest failed: ${response.status}`);
    }

    const payload = await response.json();
    const routes = Array.isArray(payload?.data)
      ? payload.data.filter((item) => item?.path)
      : [];

    return routes.length ? routes : fallbackRoutes;
  } catch {
    console.warn(`Unable to fetch SEO routes from ${seoUrl}. Using fallback routes.`);
    return fallbackRoutes;
  }
}

async function writeSeoAssets(siteUrl, routeEntries) {
  const normalizedSiteUrl = (siteUrl || defaultSiteUrl).replace(/\/+$/, "");
  const todayIso = new Date().toISOString().split("T")[0];

  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /dashboard",
    "Disallow: /login",
    "Disallow: /signup",
    "",
    `Sitemap: ${normalizedSiteUrl}/sitemap.xml`,
    "",
  ].join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${routeEntries
    .map((entry) => {
      const route = entry.path;
      const lastmod = entry.lastmod || todayIso;
      const changefreq = entry.changefreq || ROUTE_SEO_MAP[route]?.changefreq || "weekly";
      const priority = entry.priority || ROUTE_SEO_MAP[route]?.priority || (route === "/" ? "1.0" : "0.8");
      const imgUrl = entry.image ? normalizeUrl(normalizedSiteUrl, entry.image) : "";
      const imgBlock = imgUrl
        ? `\n    <image:image>\n      <image:loc>${escapeXml(imgUrl)}</image:loc>${
            entry.title ? `\n      <image:title>${escapeXml(entry.title)}</image:title>` : ""
          }\n    </image:image>`
        : "";
      return `  <url>\n    <loc>${escapeXml(`${normalizedSiteUrl}${route}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>${imgBlock}\n  </url>`;
    })
    .join("\n")}\n</urlset>`;

  await fs.writeFile(path.join(distDir, "robots.txt"), robotsTxt, "utf8");
  await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");
}

async function prerender() {
  const frontendEnv = await readFrontendEnv();
  const apiBaseUrl = process.env.VITE_BACKEND_API || frontendEnv.VITE_BACKEND_API || "";
  const siteUrl = process.env.VITE_SITE_URL || frontendEnv.VITE_SITE_URL || defaultSiteUrl;
  const fetchedEntries = await fetchSeoRoutes(apiBaseUrl);

  const entryMap = new Map();
  for (const fb of fallbackRoutes) {
    entryMap.set(fb.path, fb);
  }
  for (const item of fetchedEntries) {
    entryMap.set(item.path, { ...(entryMap.get(item.path) || {}), ...item });
  }
  const routeEntries = Array.from(entryMap.values());

  const shouldSkipBrowserPrerender =
    process.env.VERCEL === "1" ||
    process.env.CI === "true" ||
    process.env.SKIP_PUPPETEER_PRERENDER === "1";

  async function doStaticPrerender() {
    await createStaticSeoSnapshots(routeEntries, siteUrl);
    await writeSeoAssets(siteUrl, routeEntries);
    console.log("Static SEO prerender complete.");
  }

  if (shouldSkipBrowserPrerender) {
    await doStaticPrerender();
    return;
  }

  const server = createStaticServer();
  await new Promise((resolve) => server.listen(4173, resolve));

  let puppeteer;
  try {
    puppeteer = await import("puppeteer");
  } catch (error) {
    console.warn("Puppeteer import failed, using static SEO prerender:", error.message || error);
    await doStaticPrerender();
    server.close();
    return;
  }

  let browser;
  try {
    browser = await puppeteer.default.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  } catch (error) {
    console.warn("Puppeteer launch failed, using static SEO prerender:", error.message || error);
    await doStaticPrerender();
    server.close();
    return;
  }

  try {
    for (const entry of routeEntries) {
      const page = await browser.newPage();
      await page.goto(`http://127.0.0.1:4173${entry.path}`, {
        waitUntil: "networkidle0",
      });

      await page.waitForSelector("#root", { timeout: 10000 });
      await page.waitForFunction(() => document.title && document.title.length > 0);

      const html = await page.content();
      await writeSnapshot(entry.path, `<!doctype html>\n${html}`);
      await page.close();

      console.log(`Prerendered: ${entry.path}`);
    }

    await writeSeoAssets(siteUrl, routeEntries);
  } finally {
    await browser.close();
    server.close();
  }
}

prerender().catch((error) => {
  console.error("Prerender failed", error);
  process.exit(1);
});
