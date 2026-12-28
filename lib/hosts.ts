export const SITE_HOST = "ternsecure.com";
export const DOCS_HOST = "docs.ternsecure.com";

/** The public address of the docs, for canonical links and the sitemap. */
export const DOCS_URL = `https://${DOCS_HOST}`;

/**
 * The docs landing page. On the docs host, `proxy.ts` serves it at `/`.
 * Everywhere else, `/` is the marketing home page, so it is at `/docs`.
 */
export const DOCS_HOME = "/docs";
