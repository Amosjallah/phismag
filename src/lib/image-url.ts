/**
 * High-resolution Unsplash URL (default 2400px, q=92).
 * Use with photo path only, e.g. `unsplashPhoto("photo-1515562141207-7a88fb7ce338")`.
 */
export function unsplashPhoto(photoPath: string, w: 2400 | 2800 = 2400) {
  return `https://images.unsplash.com/${photoPath}?w=${w}&q=92&fit=max`;
}

/**
 * Normalizes Unsplash URLs for reliable WebP/AVIF delivery and consistent quality.
 */
export function optimizeUnsplashSrc(src: string): string {
  if (!src || typeof src !== "string") return src;
  if (!/images\.unsplash\.com/i.test(src)) return src;
  try {
    const u = new URL(src, "https://images.unsplash.com");
    u.searchParams.set("auto", "format");
    const q = u.searchParams.get("q");
    u.searchParams.set("q", q ? String(Math.min(92, Math.max(75, Number(q) || 90))) : "90");
    if (!u.searchParams.has("fit")) {
      u.searchParams.set("fit", "max");
    }
    return u.toString();
  } catch {
    return src;
  }
}

/** Subtle dark/bronze placeholder for `placeholder="blur"`. */
export const BLUR_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzBjMGMwYyIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNiMDhkNTciIG9wYWNpdHk9Ii4xNSIvPjwvc3ZnPg==";
