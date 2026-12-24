import { Code2, Cloud, Smartphone, Workflow, Database, Shield, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";
import Reveal from "./ui/Reveal";

const capabilities = [
  { icon: Code2, title: "Custom Software", description: "Web applications, enterprise systems, and SaaS platforms." },
  { icon: Smartphone, title: "Mobile Development", description: "Native and cross-platform mobile solutions." },
  { icon: Cloud, title: "Cloud Solutions", description: "Scalable cloud-native applications and infrastructure." },
  { icon: Workflow, title: "Business Automation", description: "Streamline workflows and improve operational efficiency." },
  { icon: Database, title: "System Integration", description: "Connect ERP, CRM, APIs, and third-party platforms." },
  { icon: Shield, title: "Secure Architecture", description: "Built with performance, reliability, and security in mind." },
];

export default function TechnologyOverview() {
  return (
    <section id="technology" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-start">
        {/* Sticky intro */}
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            align="left"
            className="!mb-8"
            eyebrow="Technology Services"
            title="Engineering Digital Products"
            highlight="That Drive Business Growth"
            subtitle="We transform ambitious ideas into robust, scalable digital solutions through expert software development, cloud architecture, and enterprise integration."
          />
          <Reveal>
            <Link to="/products/custom-apps" className="group btn btn-ink">
              See what we build
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.08}>
              <SpotlightCard className="group h-full rounded-3xl border border-line bg-canvas-alt p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:bg-surface hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-surface text-accent-copy ring-1 ring-line group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500 transition-colors duration-300">
                    <c.icon className="w-6 h-6" strokeWidth={1.7} />
                  </span>
                  <span className="font-display text-sm font-semibold text-muted tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground">{c.title}</h3>
                <p className="mt-2 text-muted leading-relaxed">{c.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
