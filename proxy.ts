import { NextResponse, type NextRequest } from "next/server";
import { DOCS_HOME, DOCS_HOST, DOCS_URL, SITE_HOST } from "@/lib/hosts";
import { products } from "@/lib/products";

const PERMANENT = 308;
const TEMPORARY = 307;

/** Files that belong to the docs */
const docsFiles = ["/llms-full.txt", "/sitemap.xml"];

const isUnder = (pathname: string, base: string) =>
  pathname === base || pathname.startsWith(`${base}/`);

/**
 * One app serves two hosts: the docs on `docs.ternsecure.com` and the marketing
 * site on `ternsecure.com`. Any other host, such as localhost or a Vercel
 * preview, serves both: the site at `/` and the docs landing page at `/docs`.
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase().split(":")[0];
  const { pathname } = request.nextUrl;

  const redirect = (to: string, status: number) => {
    const url =
      host === SITE_HOST
        ? new URL(to, DOCS_URL)
        : Object.assign(request.nextUrl.clone(), { pathname: to });
    url.search = request.nextUrl.search;
    return NextResponse.redirect(url, status);
  };

  // The docs were at /docs/... before each product had its own section, and
  // they were all about auth.
  if (pathname.startsWith("/docs/")) {
    const rest = pathname.slice("/docs".length);
    // Shared text that used to be published as pages by mistake
    const to = isUnder(rest, "/_partial") ? "/auth" : `/auth${rest}`;
    return redirect(to, PERMANENT);
  }

  if (host === DOCS_HOST) {
    if (pathname === DOCS_HOME) return redirect("/", PERMANENT);
    if (pathname === "/") {
      return NextResponse.rewrite(new URL(DOCS_HOME, request.url));
    }
  }

  if (host === SITE_HOST) {
    if (pathname === DOCS_HOME) return redirect("/", PERMANENT);
    // Not permanent: browsers would remember it, and the site may want an
    // address like ternsecure.com/chat for itself later.
    if (
      docsFiles.includes(pathname) ||
      products.some(({ slug }) => isUnder(pathname, `/${slug}`))
    ) {
      return redirect(pathname, TEMPORARY);
    }
  }

  return NextResponse.next();
}

export const config = {
  // Everything except the search API, Next.js and Vercel files, and images
  matcher: ["/((?!api/|_next/|_vercel/|.*\\.(?:ico|png|jpg|svg|webp)$).*)"],
};
