export function parseVideoMedia(rawUrl = "") {
  const url = String(rawUrl || "").trim();
  if (!url || url === "#" || url === "https://www.youtube.com/" || url === "https://youtube.com/") {
    return { type: "none", src: "", originalUrl: url };
  }

  // Direct video files (including Supabase storage uploads)
  if (/\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url)) {
    return { type: "video", src: url, originalUrl: url };
  }

  // YouTube formats: watch?v=, youtu.be/, shorts/, embed/
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.replace(/^\/+/, "").split("/")[0];
      if (id) {
        return {
          type: "iframe",
          src: `https://www.youtube.com/embed/${id}?rel=0`,
          autoplaySrc: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
          originalUrl: url,
        };
      }
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      let id = parsed.searchParams.get("v");
      if (!id && parsed.pathname.includes("/shorts/")) {
        id = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
      }
      if (!id && parsed.pathname.includes("/embed/")) {
        id = parsed.pathname.split("/embed/")[1]?.split("/")[0];
      }
      if (id) {
        return {
          type: "iframe",
          src: `https://www.youtube.com/embed/${id}?rel=0`,
          autoplaySrc: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
          originalUrl: url,
        };
      }
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const segments = parsed.pathname.split("/").filter(Boolean);
      const id = segments[segments.length - 1];
      if (id && /^\d+$/.test(id)) {
        return {
          type: "iframe",
          src: `https://player.vimeo.com/video/${id}`,
          autoplaySrc: `https://player.vimeo.com/video/${id}?autoplay=1`,
          originalUrl: url,
        };
      }
    }
  } catch {
    // Not a full URL; fall through
  }

  return { type: "iframe", src: url, autoplaySrc: url, originalUrl: url };
}
