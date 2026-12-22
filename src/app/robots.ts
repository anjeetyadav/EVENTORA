import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/account/", "/login", "/signup", "/vendor/"],
    },
    sitemap: "https://eventora-iota-jade.vercel.app/sitemap.xml",
  };
}
