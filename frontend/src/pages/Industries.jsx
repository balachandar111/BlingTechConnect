// src/pages/Industries.jsx
import { useEffect } from "react";
import { ArrowRight, Building2 } from "lucide-react";
import { industries } from "../data/industries";
import CTASection from "../components/CTASection";
import PageHeader from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import SpotlightCard from "../components/ui/SpotlightCard";
import Reveal from "../components/ui/Reveal";
import Icon from "../components/ui/Icon";

export default function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        icon={Building2}
        eyebrow="Industry Solutions"
        title="Industries We"
        highlight="Serve"
        subtitle="Delivering specialized QR-based traceability, anti-counterfeiting, and customer engagement solutions tailored to high-value sectors."
        crumbs={[{ label: "Industries" }]}
      />

      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Sectors"
            title="Solutions shaped around"
            highlight="your industry"
            subtitle="Every sector has its own risks and opportunities. Our platform adapts to each one."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {industries.map((industry, i) => (
              <Reveal key={industry.id} delay={(i % 4) * 0.07} className="h-full">
                <SpotlightCard className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-lift">
                  <span className="h-1 w-full bg-linear-to-r from-indigo-600 via-blue-500 to-purple-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                  <div className="flex grow flex-col p-7">
                    <span className="grid place-items-center w-14 h-14 rounded-xl bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon name={industry.icon} fallback="Building2" className="w-7 h-7" strokeWidth={1.7} />
                    </span>

                    <h3 className="mt-6 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-700">
                      {industry.title}
                    </h3>
                    <p className="mt-3 grow leading-relaxed text-slate-600">
                      {industry.description}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 group-hover:text-indigo-800">
                      Tailored Protection &amp; Engagement
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to Protect & Engage Your Industry?"
        subtext="Whether you're in FMCG, pharma, retail, beverages, electronics, beauty, or logistics — we have specialized solutions built for your sector."
        primaryCta="Get Industry-Specific Demo"
        secondaryCta="Contact Us"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
