import { CodeSection } from "@/components/code-section";
import { FrameworkSupport } from "@/components/framework-support";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { SiteLayout } from "@/components/site-layout";
import { TogetherSection } from "@/components/together-section";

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
