import { useEffect } from "react";
import CTASection from "../components/CTASection";
import HeroCarousel from "../components/HeroCarousel";
import HeroRevolutionSection from "../components/HeroRevolutionSection";
import AboutUsSection from "../components/AboutUsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import FeaturesSection from "../components/FeaturesSection";
import CaseStudiesSection from "../components/CaseStudiesSection";
import ProductsSection from "../components/ProductsSection";
import IndustriesSection from "../components/IndustriesSection";
import WhyChooseSection from "../components/WhyChooseSection";
import SolutionsSection from "../components/SolutionsSection";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <HeroCarousel />
      <HeroRevolutionSection />
      <AboutUsSection />
      <SolutionsSection />
      <FeaturesSection />
      <ProductsSection />
      <HowItWorksSection />
      <IndustriesSection />
      <WhyChooseSection />
      <CaseStudiesSection />

      {/* CTA – Updated */}
      <CTASection
        headline="Ready to Revolutionize Your Brand’s Trust, Traceability & Loyalty?"
        subtext="Secure supply chains, engage customers directly via QR, and unlock measurable growth with our QR-based intelligence platform."
        primaryCta="Get a Demo"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
