import { Link } from "react-router-dom";
import { ShieldCheck, PackageCheck, Gift, ArrowUpRight } from "lucide-react";
import Reveal from "./ui/Reveal";

const pillars = [
  {
    icon: ShieldCheck,
    kicker: "01 — Trust",
    title: "Product authenticity",
    text: "Tamper-evident, encrypted QR codes that customers can verify in a single scan.",
    to: "/solutions/anti-counterfeiting",
  },
  {
    icon: PackageCheck,
    kicker: "02 — Traceability",
    title: "Supply-chain visibility",
    text: "Batch-level tracking from the factory floor to the retail shelf, audit-ready.",
    to: "/solutions/track-trace",
  },
  {
    icon: Gift,
    kicker: "03 — Engagement",
    title: "Loyalty that repeats",
    text: "Scan-to-reward campaigns and WhatsApp nudges that bring buyers back.",
    to: "/solutions/customer-engagement",
  },
];

/** Overlaps the hero with a rounded edge: the brand promise in three pillars. */
export default function HeroRevolutionSection() {
  return (
    <section className="relative z-10 -mt-12 rounded-t-[2.5rem] bg-surface pt-14 pb-6 md:pt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <Link
                to={p.to}
                className="group relative flex h-full flex-col rounded-3xl border border-line bg-surface p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-lift"
              >
                <div className="flex items-start justify-between">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl theme-dark bg-ink text-brand-copy transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                    <p.icon className="w-6 h-6" strokeWidth={1.7} />
                  </span>
                  <span className="grid place-items-center w-9 h-9 rounded-full border border-line text-muted transition-all group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-accent-copy">{p.kicker}</p>
                <h3 className="mt-2 text-xl font-bold text-foreground">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
