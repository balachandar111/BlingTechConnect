import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  MapPinned,
  HeartHandshake,
  Pill,
  Sparkles,
  Cpu,
  Wine,
  Wrench,
  Gem,
  Store,
  ShoppingBasket,
} from "lucide-react";
import SolutionCard from "../components/SolutionCard";
import CTASection from "../components/CTASection";
import PageHeader, { btnPrimary, btnSecondary } from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { solutions } from "../data/solutions";

const reasons = [
  { icon: ShieldCheck, title: "Protect Your Brand", text: "Combat counterfeits and unauthorized distribution" },
  { icon: MapPinned, title: "Track Every Product", text: "End-to-end supply chain visibility" },
  { icon: HeartHandshake, title: "Engage Customers", text: "Build loyalty and repeat purchases" },
];

const sectors = [
  { icon: ShoppingBasket, label: "FMCG" },
  { icon: Pill, label: "Pharmaceuticals" },
  { icon: Sparkles, label: "Beauty & Cosmetics" },
  { icon: Cpu, label: "Electronics" },
  { icon: Wine, label: "Beverages" },
  { icon: Wrench, label: "Spare Parts" },
  { icon: Gem, label: "Premium Goods" },
  { icon: Store, label: "Retail" },
];

export default function Solutions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        icon={Lightbulb}
        eyebrow="Business Solutions"
        title="Our Business"
        highlight="Solutions"
        subtitle="End-to-end solutions for brand protection, supply chain visibility, and customer engagement."
        crumbs={[{ label: "Solutions" }]}
      >
        <Link to="/contact" className={btnPrimary}>
          Discover Solutions
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Link>
        <a href="#solutions" className={btnSecondary}>
          View All Solutions
        </a>
      </PageHeader>

      {/* Solutions grid */}
      <section id="solutions" className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Solutions"
            title="Built for trust,"
            highlight="visibility & growth"
            subtitle="Explore the solutions that secure your products and connect you with customers."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {solutions.map((solution, i) => (
              <Reveal key={solution.id} delay={(i % 2) * 0.08} className="h-full">
                <SolutionCard {...solution} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Why BlingTech"
            title="Why Choose Our"
            highlight="Solutions"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-indigo-200">
                  <span className="mx-auto grid place-items-center w-14 h-14 rounded-xl bg-linear-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/25">
                    <r.icon className="w-7 h-7" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{r.title}</h3>
                  <p className="mt-1.5 text-slate-600">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Sectors"
            title="Industries We"
            highlight="Serve"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {sectors.map((s, i) => (
              <Reveal key={s.label} delay={(i % 4) * 0.06}>
                <div className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lift">
                  <span className="grid place-items-center w-10 h-10 shrink-0 rounded-lg bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                    <s.icon className="w-5 h-5" />
                  </span>
                  <span className="font-semibold text-slate-900">{s.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to Protect Your Brand & Engage Customers?"
        subtext="Let's discuss which solution fits your business best."
        primaryCta="Schedule a Demo"
        primaryLink="/contact"
      />
    </div>
  );
}
