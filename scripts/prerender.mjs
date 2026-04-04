import fs from "node:fs/promises";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const defaultSiteUrl = "https://jalaramestate.com";

const fallbackRoutes = [
  "/",
  "/aboutus",
  "/projects",
  "/contactus",
  "/search",
  "/reviews",
  "/residential",
  "/commercial",
];

function parseEnvFile(content = "") {
  return content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .reduce((acc, line) => {
      const separatorIndex = line.indexOf("=");

      if (separatorIndex === -1) {
        return acc;
      }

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

async function writeSnapshot(route, html) {
  if (route === "/") {
    await fs.writeFile(path.join(distDir, "index.html"), html, "utf8");
    return;
  }

  const outputDir = path.join(distDir, route.slice(1));
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(path.join(outputDir, "index.html"), html, "utf8");
}

async function createFallbackSnapshots(routes) {
  const indexHtml = await fs.readFile(path.join(distDir, "index.html"), "utf8");

  for (const route of routes) {
    await writeSnapshot(route, indexHtml);
    console.log(`Prepared static snapshot: ${route}`);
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
      ? payload.data.map((item) => item?.path).filter(Boolean)
      : [];

    return routes.length ? routes : fallbackRoutes;
  } catch (error) {
    console.warn(`Unable to fetch SEO routes from ${seoUrl}. Using fallback routes.`);
    return fallbackRoutes;
  }
}

async function writeSeoAssets(siteUrl, routes) {
  const normalizedSiteUrl = (siteUrl || defaultSiteUrl).replace(/\/+$/, "");
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${normalizedSiteUrl}/sitemap.xml\n`;
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map(
      (route) =>
        `  <url>\n    <loc>${normalizedSiteUrl}${route}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${route === "/" ? "1.0" : "0.8"}</priority>\n  </url>`
    )
    .join("\n")}\n</urlset>`;

  await fs.writeFile(path.join(distDir, "robots.txt"), robotsTxt, "utf8");
  await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");
}

async function prerender() {
  const frontendEnv = await readFrontendEnv();
  const apiBaseUrl = process.env.VITE_BACKEND_API || frontendEnv.VITE_BACKEND_API || "";
  const siteUrl = process.env.VITE_SITE_URL || frontendEnv.VITE_SITE_URL || defaultSiteUrl;
  const routes = await fetchSeoRoutes(apiBaseUrl);
  const uniqueRoutes = [...new Set([...fallbackRoutes, ...routes])];
  const shouldSkipBrowserPrerender =
    process.env.VERCEL === "1" ||
    process.env.CI === "true" ||
    process.env.SKIP_PUPPETEER_PRERENDER === "1";

  async function doFallbackPrerender() {
    await createFallbackSnapshots(uniqueRoutes);
    await writeSeoAssets(siteUrl, uniqueRoutes);
    console.log("Browser prerender skipped for deployment environment.");
  }

  if (shouldSkipBrowserPrerender) {
    await doFallbackPrerender();
    return;
  }

  const server = createStaticServer();

  await new Promise((resolve) => server.listen(4173, resolve));

  let puppeteer;
  try {
    puppeteer = await import("puppeteer");
  } catch (error) {
    console.warn("Puppeteer import failed, using fallback prerender:", error.message || error);
    await doFallbackPrerender();
    return;
  }

  let browser;
  try {
    browser = await puppeteer.default.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  } catch (error) {
    console.warn("Puppeteer launch failed, using fallback prerender:", error.message || error);
    await doFallbackPrerender();
    return;
  }

  try {
    for (const route of uniqueRoutes) {
      const page = await browser.newPage();
      await page.goto(`http://127.0.0.1:4173${route}`, {
        waitUntil: "networkidle0",
      });

      await page.waitForSelector("#root", { timeout: 10000 });
      await page.waitForFunction(() => document.title && document.title.length > 0);

      const html = await page.content();
      await writeSnapshot(route, `<!doctype html>\n${html}`);
      await page.close();

      console.log(`Prerendered: ${route}`);
    }

    await writeSeoAssets(siteUrl, uniqueRoutes);
  } finally {
    await browser.close();
    server.close();
  }
}

prerender().catch((error) => {
  console.error("Prerender failed", error);
  process.exit(1);
});
