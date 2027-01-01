import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/promos?view=new$",
      disallow: ["/api/", "/promos?", "/zoeken?"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
