import CTASection from "../components/CTASection";
import HeroCarousel from "../components/HeroCarousel";
import HeroRevolutionSection from "../components/HeroRevolutionSection";
import AboutUsSection from "../components/AboutUsSection";
import SolutionsShowcase from "../components/SolutionsShowcase";
import CaseStudiesSection from "../components/CaseStudiesSection";
import FeaturesSection from "../components/FeaturesSection";
import ProductsSection from "../components/ProductsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import TechnologyOverview from "../components/TechnologyOverview";
import IndustriesSection from "../components/IndustriesSection";
import WhyChooseSection from "../components/WhyChooseSection";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>
          Bling Tech Connect | Business Automation & Digital Transformation
          Solutions
        </title>

        <meta
          name="description"
          content="Bling Tech Connect provides anti-counterfeit systems, track & trace, digital warranty platforms, RFID inventory solutions, AI chatbot, and enterprise software development."
        />

        <meta
          name="keywords"
          content="Bling Tech Connect, digital transformation solutions, RFID inventory system, anti counterfeit solution, digital warranty platform, track and trace system, AI chatbot, enterprise software development"
        />

        <link rel="canonical" href="https://blingtechconnect.com/" />
      </Helmet>

      <div className="min-h-screen bg-canvas">
        {/* 1. Dark hero: brand promise + interactive capability showcase */}
        <HeroCarousel />
        {/* 2. Promise in three pillars (rounded edge overlaps the hero) */}
        <HeroRevolutionSection />

        {/* 3. Story: who we are -> what we do */}
        <AboutUsSection />
        <SolutionsShowcase />
        <HowItWorksSection />

        {/* 4. Proof */}
        <CaseStudiesSection />

        {/* 5. Depth */}
        <FeaturesSection />
        <ProductsSection />
        <TechnologyOverview />
        <IndustriesSection />
        <WhyChooseSection />

        <CTASection
          headline="Ready to Revolutionize Your Brand’s Trust, Traceability & Loyalty?"
          subtext="Secure supply chains, engage customers directly via QR, and unlock measurable growth with our QR-based intelligence platform."
          primaryCta="Get a Demo"
          secondaryCta="Book Free Consultation"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
