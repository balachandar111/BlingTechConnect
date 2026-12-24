import { Shield, Database, MessageSquare, Bot } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";
import Reveal from "./ui/Reveal";

const features = [
  {
    icon: Shield,
    title: "Secure & Scalable QR Technology",
    desc: "Unique, encrypted, single-use & dynamic QR codes that prevent cloning.",
    span: "lg:col-span-2",
    variant: "dark",
  },
  {
    icon: Database,
    title: "Unified Intelligence Platform",
    desc: "Centralized scan events, customer actions & analytics for optimization.",
  },
  {
    icon: MessageSquare,
    title: "Multi-Channel Customer Engagement",
    desc: "WhatsApp, SMS, web/app — no extra downloads needed.",
  },
  {
    icon: Bot,
    title: "Automation & AI-Driven Rules Engine",
    desc: "Adaptive logic for rewards, notifications & campaigns.",
    span: "lg:col-span-2",
    variant: "brand",
  },
];

const styles = {
  dark: "bg-ink-glow text-white border-white/10 shadow-xl shadow-ink/20",
  brand: "theme-dark bg-gradient-to-br from-brand-600 via-brand-700 to-blue-800 text-white border-transparent shadow-xl shadow-brand-700/25",
  light: "bg-canvas-alt border-line hover:border-brand-300 hover:shadow-lift",
};

export default function FeaturesSection() {
  return (
    <section id="advantages" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Sets Us Apart"
          title="Core"
          highlight="Advantages"
          subtitle="Purpose-built for brands serious about protection, insights, and loyalty."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const v = f.variant || "light";
            const onDark = v !== "light";
            return (
              <Reveal key={f.title} delay={i * 0.07} className={f.span || ""}>
                <SpotlightCard
                  dark={onDark}
                  className={`group relative h-full overflow-hidden rounded-3xl p-8 lg:p-10 border transition-all duration-300 hover:-translate-y-1 ${styles[v]}`}
                >
                  {onDark && <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />}
                  <span className="font-display absolute right-7 top-6 text-6xl font-bold text-current opacity-[0.06]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`relative grid place-items-center w-12 h-12 rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                      onDark ? "bg-white/10 text-brand-copy ring-1 ring-white/10" : "bg-surface-2 text-accent-copy"
                    }`}
                  >
                    <f.icon className="w-6 h-6" />
                  </span>
                  <h3 className={`relative mt-6 text-xl lg:text-2xl font-bold ${onDark ? "text-white" : "text-foreground"}`}>
                    {f.title}
                  </h3>
                  <p className={`relative mt-3 leading-relaxed ${v === "brand" ? "text-white" : "text-muted"}`}>
                    {f.desc}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
