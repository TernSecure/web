import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="pt-16 pb-12 md:pt-20 md:pb-16 lg:pt-24 lg:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-6 px-3 py-1 text-sm">TernSecure Beta is Live</Badge>

          <h1 className="mb-6 text-5xl font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
            Firebase Authentication
            <br />
            Made Simple
          </h1>

          <p className="mb-10 text-lg text-muted-foreground text-balance leading-relaxed sm:text-xl">
            The complete Firebase toolkit for React. Start with authentication today.
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="group" asChild>
              <a href="#authentication">
                Explore Authentication
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/docs">View Documentation</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
