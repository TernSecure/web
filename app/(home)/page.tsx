import type { Metadata } from "next";
import { CodeSection } from "@/components/code-section";
import { FrameworkSupport } from "@/components/framework-support";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { SiteLayout } from "@/components/site-layout";
import { TogetherSection } from "@/components/together-section";
import { SITE_URL } from "@/lib/hosts";

// The title and the description are the ones of `app/layout.tsx`
export const metadata: Metadata = { alternates: { canonical: SITE_URL } };

export default function HomePage() {
  return (
    <SiteLayout>
      <HeroSection />
      <ServicesSection />
      <TogetherSection />
      <CodeSection />
      <FrameworkSupport />
    </SiteLayout>
  );
}
