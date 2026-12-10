const YOUTUBE_ID_REGEX =
  /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/;

/**
 * Extracts a YouTube video ID from standard watch, share (`youtu.be`),
 * Shorts, or embed URLs.
 */
export function extractYouTubeId(url: string): string | null {
  const match = url.match(YOUTUBE_ID_REGEX);
  return match ? match[1] : null;
}

/**
 * Converts a YouTube URL into an autoplay inline embed URL without adding
 * extra branding chrome.
 */
export function getYouTubeEmbedUrl(url: string, origin?: string): string | null {
  const videoId = extractYouTubeId(url);
  if (!videoId) return null;
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    playsinline: "1",
    enablejsapi: "1",
  });
  if (origin) {
    params.set("origin", origin);
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

/**
 * Builds ranked thumbnail URLs for a YouTube video so callers automatically
 * pick the highest available resolution matching the video's native aspect.
 */
export function getYouTubeThumbnailCandidates(
  url: string,
  aspectRatio?: "9:16" | "16:9"
): string[] {
  const videoId = extractYouTubeId(url);
  if (!videoId) return [];

  const isVertical =
    aspectRatio === "9:16" || /youtube\.com\/shorts\//i.test(url);

  const variants = isVertical
    ? ["oar2.jpg", "maxresdefault.jpg", "sddefault.jpg", "hqdefault.jpg"]
    : ["maxresdefault.jpg", "sddefault.jpg", "hqdefault.jpg"];

  return variants.map((variant) => `https://i.ytimg.com/vi/${videoId}/${variant}`);
}
