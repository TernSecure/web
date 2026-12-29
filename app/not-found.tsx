import type { Metadata } from "next";
import Link from "next/link";
import { TernSecureIcon } from "@/app/layout.client";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page Not Found | TernSecure" };

/**
 * For both hosts. Next.js sends it with every page, so it has no menu and no
 * footer.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <TernSecureIcon aria-hidden="true" className="size-10" />
      <h1 className="text-4xl font-semibold tracking-tighter text-balance sm:text-5xl">
        Page Not Found
      </h1>
      <p className="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
        This address does not exist, or the page has moved.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="lg" asChild>
          <Link href="/">Go to the Home Page</Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="/docs">Read the Docs</Link>
        </Button>
      </div>
    </main>
  );
}
