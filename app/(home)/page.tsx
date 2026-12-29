import { CodeSection } from "@/components/code-section";
import { FrameworkSupport } from "@/components/framework-support";
import { HeroSection } from "@/components/hero-section";
import { Footer } from "@/components/home-footer";
import { ServicesSection } from "@/components/services-section";
import { TogetherSection } from "@/components/together-section";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <TogetherSection />
      <CodeSection />
      <FrameworkSupport />
      <Footer />
    </div>
  );
}
