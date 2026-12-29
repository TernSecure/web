import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="pt-12 pb-10 md:pt-20 md:pb-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-semibold tracking-tighter text-balance sm:text-5xl lg:text-6xl">
            Authentication, Realtime, Chat, and Voice for Your React App
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-balance text-muted-foreground">
            TernSecure is a set of SDKs for developers who build with Next.js
            and React. Start with Authentication today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/auth/getting-started/installation">
                Get Started
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/docs">Docs</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
