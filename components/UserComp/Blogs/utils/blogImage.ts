const BACKEND_STATIC_BASE = "https://touristtt.runasp.net";
export const DEFAULT_BLOG_FALLBACK_IMAGE =
  "/Blogs/no-image.svg";

/**
 * Resolves a backend blog image path to a complete, valid URL with graceful fallback.
 */
export function getBlogImageUrl(imageUrl?: string | null): string {
  if (!imageUrl || imageUrl.trim() === "") {
    return DEFAULT_BLOG_FALLBACK_IMAGE;
  }
  const clean = imageUrl.trim();
  let comparableUrl = clean;
  try {
    comparableUrl = decodeURIComponent(clean);
  } catch {
    // Keep the original value if the backend URL contains malformed escaping.
  }
  if (comparableUrl.toLowerCase().includes("homeherobg")) {
    return DEFAULT_BLOG_FALLBACK_IMAGE;
  }
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }
  if (clean.startsWith("/")) {
    return `${BACKEND_STATIC_BASE}${clean}`;
  }
  return `${BACKEND_STATIC_BASE}/${clean}`;
}
