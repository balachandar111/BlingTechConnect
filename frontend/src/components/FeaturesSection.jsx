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
    tone: "from-indigo-600 to-blue-600",
    dark: true,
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
  },
];

export default function FeaturesSection() {
  return (
    <section id="advantages" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Sets Us Apart"
          title="Core"
          highlight="Advantages"
          subtitle="Purpose-built for brands serious about protection, insights, and loyalty."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.07} className={f.span || ""}>
              <SpotlightCard
                className={`group h-full rounded-3xl p-8 lg:p-10 border transition-all duration-300 hover:-translate-y-1 ${
                  f.dark
                    ? `bg-gradient-to-br ${f.tone} text-white border-transparent shadow-xl shadow-indigo-600/25`
                    : "bg-white border-slate-200 shadow-soft hover:shadow-lift hover:border-indigo-200"
                }`}
              >
                <span
                  className={`grid place-items-center w-12 h-12 rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                    f.dark ? "bg-white/15 text-white" : "bg-indigo-50 text-indigo-600"
                  }`}
                >
                  <f.icon className="w-6 h-6" />
                </span>
                <h3 className={`mt-6 text-xl lg:text-2xl font-bold ${f.dark ? "text-white" : "text-slate-900"}`}>
                  {f.title}
                </h3>
                <p className={`mt-3 leading-relaxed ${f.dark ? "text-indigo-100" : "text-slate-600"}`}>
                  {f.desc}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
