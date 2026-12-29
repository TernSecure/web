import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/hosts";
import { products } from "@/lib/products";

/** `proxy.ts` serves it at `ternsecure.com/sitemap.xml`. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...products.map(({ slug }) => ({ url: `${SITE_URL}/${slug}` })),
  ];
}
