import { Code2, Cloud, Smartphone, Workflow, Database, Shield, ArrowUpRight } from "lucide-react";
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
    <section id="technology" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology Services"
          title="Engineering Digital Products"
          highlight="That Drive Business Growth"
          subtitle="We transform ambitious ideas into robust, scalable digital solutions through expert software development, cloud architecture, and enterprise integration."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.08}>
              <SpotlightCard className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                    <c.icon className="w-6 h-6" strokeWidth={1.8} />
                  </span>
                  <span className="text-sm font-semibold text-slate-300 tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{c.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            to="/products/custom-apps"
            className="group inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-800"
          >
            See what we build
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
