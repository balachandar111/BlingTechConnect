import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, QrCode, BadgeCheck, Repeat } from "lucide-react";
import Reveal from "./ui/Reveal";

const pillars = [
  { icon: QrCode, title: "Smart traceability", text: "Dynamic track & trace across every batch and box." },
  { icon: BadgeCheck, title: "Authenticity verification", text: "Tamper-evident QR codes customers can verify instantly." },
  { icon: Repeat, title: "Customer retention", text: "Reward-driven engagement that brings buyers back." },
];

export default function AboutUsSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* Image */}
        <Reveal x={-30} y={0} className="relative order-1">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-blue-500/10 blur-2xl" aria-hidden />
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl shadow-indigo-900/15 ring-1 ring-slate-200">
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1400"
              alt="Bling Tech Connect team working on innovative QR solutions"
              loading="lazy"
              className="w-full h-[26rem] lg:h-[32rem] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 backdrop-blur px-5 py-4 shadow-lg">
              <p className="text-sm font-semibold italic text-indigo-700">
                “Every product has a story — and customers should be a part of it.”
              </p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              <span className="h-px w-6 bg-indigo-500" /> About us
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900">
              About <span className="gradient-text">Bling Tech Connect</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
              <p>
                At Bling Tech Connect, we empower brands with a powerful
                ecosystem that blends smart product traceability, authenticity
                verification, and customer retention tools — all through
                innovative QR-based solutions.
              </p>
              <p>
                From dynamic track &amp; trace systems to reward-driven customer
                engagement, we enable brands to unlock deeper insights, stronger
                loyalty, and measurable sales growth.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full rounded-2xl border border-slate-200 bg-white p-4 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-900/5 transition-shadow"
                >
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600">
                    <p.icon className="w-5 h-5" />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 leading-snug">{p.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-8">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Talk to our team
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
