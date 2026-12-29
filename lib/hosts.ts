export const SITE_HOST = "ternsecure.com";
export const DOCS_HOST = "docs.ternsecure.com";

/** The public address of the site, for canonical links. */
export const SITE_URL = `https://${SITE_HOST}`;

/** The public address of the docs, for canonical links and the sitemap. */
export const DOCS_URL = `https://${DOCS_HOST}`;

/**
 * The docs landing page. On the docs host, `proxy.ts` serves it at `/`.
 * Everywhere else, `/` is the marketing home page, so it is at `/docs`.
 */
export const DOCS_HOME = "/docs";

export const GITHUB_URL = "https://github.com/TernSecure";
export const NPM_URL = "https://www.npmjs.com/package/@tern-secure/nextjs";
