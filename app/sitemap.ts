import type { MetadataRoute } from "next";

// List the existing public brand pages. Account, checkout and workspace URLs
// do not belong in the sitemap. No invented modification dates or products.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://symnor.com/" },
    { url: "https://symnor.com/shop" },
    { url: "https://symnor.com/join" },
    { url: "https://symnor.com/about" },
    { url: "https://symnor.com/contact" },
  ];
}
