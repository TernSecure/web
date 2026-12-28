import type { MetadataRoute } from "next";
import { DOCS_URL } from "@/lib/hosts";
import { source } from "@/lib/source";

/** The sitemap of the docs host. `proxy.ts` sends ternsecure.com here too. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: DOCS_URL },
    ...source.getPages().map((page) => ({ url: `${DOCS_URL}${page.url}` })),
  ];
}
