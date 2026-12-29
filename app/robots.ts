import type { MetadataRoute } from "next";
import { DOCS_URL, SITE_URL } from "@/lib/hosts";

/** One file for both hosts, so it lists the sitemap of each. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: [`${SITE_URL}/sitemap.xml`, `${DOCS_URL}/sitemap.xml`],
  };
}
