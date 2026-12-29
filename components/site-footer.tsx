import Link from "next/link";
import { TernSecureIcon } from "@/app/layout.client";
import { SoonBadge } from "@/components/service-status";
import { GITHUB_URL, NPM_URL } from "@/lib/hosts";
import { products } from "@/lib/products";

const linkClass =
  "rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-4 font-semibold">{title}</h2>
      <ul className="flex flex-col gap-3 text-sm">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 lg:grid-cols-5">
          <div className="col-span-2">
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <TernSecureIcon aria-hidden="true" className="size-6" />
              <span className="text-xl font-semibold" translate="no">
                TernSecure
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-pretty text-muted-foreground">
              Authentication, realtime, chat, and voice for apps built with
              Next.js and React.
            </p>
          </div>

          <Column title="Services">
            {products.map(({ slug, fullName, available }) => (
              <li key={slug} className="flex items-center gap-2">
                <Link href={`/${slug}`} className={linkClass}>
                  {fullName}
                </Link>
                <SoonBadge available={available} className="px-1.5" />
              </li>
            ))}
          </Column>

          <Column title="Docs">
            <li>
              <Link href="/docs" className={linkClass}>
                All Docs
              </Link>
            </li>
            {products.map(({ slug, fullName, docs }) =>
              docs ? (
                <li key={slug}>
                  <Link href={docs} className={linkClass}>
                    {fullName}
                  </Link>
                </li>
              ) : null
            )}
          </Column>

          <Column title="Resources">
            <li>
              <a href={NPM_URL} className={linkClass}>
                npm
              </a>
            </li>
            <li>
              <a href={GITHUB_URL} className={linkClass}>
                GitHub
              </a>
            </li>
          </Column>
        </div>

        <p className="mx-auto mt-12 max-w-5xl border-t pt-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} TernSecure
        </p>
      </div>
    </footer>
  );
}
