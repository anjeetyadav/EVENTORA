import type { MetadataRoute } from "next";

const siteUrl = "https://eventora-iota-jade.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/categories`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/occasions`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/experiences`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/photography`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/trips`, changeFrequency: "weekly", priority: 0.8 },
  ];
}
