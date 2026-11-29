import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/en/dashboard", "/mn/dashboard", "/en/checkout/", "/mn/checkout/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
