import { HomeLayout } from "fumadocs-ui/layouts/home";
import type { LinkItemType } from "fumadocs-ui/layouts/shared";
import Link from "next/link";
import { ServiceIcon } from "@/components/service-icon";
import { SoonBadge } from "@/components/service-status";
import { SiteFooter } from "@/components/site-footer";
import { GITHUB_URL } from "@/lib/hosts";
import { baseOptions } from "@/lib/layout.shared";
import { products, type ProductSlug } from "@/lib/products";
import { cn } from "@/lib/utils";

const focus =
  "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * The links are our own elements, because the ones of Fumadocs find the current
 * page from the address. The server does not know it: `proxy.ts` serves
 * `/services/auth` at `/auth`.
 */
function getLinks(current?: ProductSlug): LinkItemType[] {
  const links = [
    ...products.map((product) => ({
      ...product,
      href: `/${product.slug}`,
      isCurrent: product.slug === current,
    })),
    {
      slug: null,
      href: "/docs",
      fullName: "Docs",
      available: true,
      isCurrent: false,
    },
  ];

  return links.flatMap(({ slug, href, fullName, available, isCurrent }) => {
    const ariaCurrent = isCurrent ? "page" : undefined;
    return [
      {
        type: "custom",
        on: "nav",
        children: (
          <li key={href}>
            <Link
              href={href}
              aria-current={ariaCurrent}
              className={cn(
                "inline-flex items-center gap-1.5 p-2 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current]:font-medium aria-[current]:text-foreground aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-8",
                focus
              )}
            >
              {fullName}
              {/* No room on a tablet */}
              <SoonBadge
                available={available}
                className="px-1.5 max-lg:hidden"
              />
            </Link>
          </li>
        ),
      },
      {
        type: "custom",
        on: "menu",
        children: (
          <Link
            href={href}
            aria-current={ariaCurrent}
            className={cn(
              "flex items-center gap-3 px-2 py-2.5 transition-colors hover:bg-accent aria-[current]:bg-accent aria-[current]:font-medium",
              focus
            )}
          >
            {slug ? (
              <ServiceIcon service={slug} />
            ) : (
              <span className="size-5" aria-hidden="true" />
            )}
            {fullName}
            <SoonBadge available={available} className="ms-auto" />
          </Link>
        ),
      },
    ];
  });
}

/** Every page of ternsecure.com: the menu, the page and the footer. */
export function SiteLayout({
  current,
  children,
}: {
  /** The service that this page is about */
  current?: ProductSlug;
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#content"
        className={cn(
          "sr-only bg-background text-sm font-medium focus:not-sr-only focus:fixed focus:start-4 focus:top-2 focus:z-50 focus:px-4 focus:py-2",
          focus
        )}
      >
        Skip to Content
      </a>
      <HomeLayout
        // A new page starts with the phone menu closed
        key={current ?? "home"}
        {...baseOptions()}
        githubUrl={GITHUB_URL}
        links={getLinks(current)}
      >
        <div id="content" tabIndex={-1} className="flex-1 scroll-mt-14 outline-none">
          {children}
        </div>
        <SiteFooter />
      </HomeLayout>
    </>
  );
}
