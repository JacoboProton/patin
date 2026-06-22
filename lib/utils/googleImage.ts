// lib/utils/googleImage.ts
/**
 * Utility to fetch a single image URL for a given product name using
 * Google Custom Search JSON API.
 *
 * Requires environment variables:
 *   - GOOGLE_API_KEY: API key for Google Custom Search
 *   - GOOGLE_CX:      Custom Search Engine ID (cx)
 *
 * The function performs a GET request to:
 * https://www.googleapis.com/customsearch/v1?key=...&cx=...&q=...&searchType=image&num=1
 *
 * It returns the URL of the first image result. If the API fails or returns no
 * items, a generic placeholder image URL is returned so that the UI always has
 * something to display.
 */
export async function fetchProductImage(productName: string): Promise<string> {
  const apiKey = process.env.GOOGLE_API_KEY;
  const cx = process.env.GOOGLE_CX;
  if (!apiKey || !cx) {
    console.warn("Google Custom Search env vars missing – returning placeholder image.");
    return "https://via.placeholder.com/300?text=No+Image";
  }

  const params = new URLSearchParams({
    key: apiKey,
    cx: cx,
    q: productName,
    searchType: "image",
    num: "1",
    safe: "active",
  });

  const url = `https://www.googleapis.com/customsearch/v1?${params.toString()}`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`Google Image fetch failed (${res.status}) – using placeholder.`);
      return "https://via.placeholder.com/300?text=No+Image";
    }
    const data = (await res.json()) as any;
    const imageLink = data?.items?.[0]?.link;
    return imageLink ?? "https://via.placeholder.com/300?text=No+Image";
  } catch (e) {
    console.error("Error fetching Google image:", e);
    return "https://via.placeholder.com/300?text=No+Image";
  }
}
