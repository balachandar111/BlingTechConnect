import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

// "Heading — detail" so each row can collapse into a clean headline + detail.
const reasons = [
  "Actionable insights vs just data — understanding customer behavior",
  "Performance-backed loyalty mechanics — cashback & scratch campaigns that increase repeat buys",
  "Flexible integration — works with 3PL, SAP/ERP, payment systems, retail networks",
  "Privacy & compliance first — brand-owned customer data",
  "Modular scale at your pace — deploy only what you need today",
].map((r) => {
  const [head, ...rest] = r.split(" — ");
  return { head, detail: rest.join(" — ") };
});

export default function WhyChooseSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            align="left"
            className="!mb-8"
            eyebrow="Why Choose Us"
            title="Why Brands Choose"
            highlight="Bling Tech Connect"
          />
          <Reveal className="space-y-6">
            <p className="text-lg leading-relaxed text-muted max-w-md">
              Built for brands that want insight, not just data — with the flexibility to start small and scale.
            </p>
            <Link to="/contact" className="group btn btn-brand">
              Start a conversation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <ul className="space-y-3">
          {reasons.map((r, i) => {
            const on = open === i;
            return (
              <li
                key={r.head}
                className={`rounded-3xl border transition-all duration-300 ${
                  on ? "bg-ink-glow border-transparent shadow-xl shadow-ink/15" : "bg-canvas-alt border-line hover:border-line"
                }`}
              >
                <button
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  className="w-full flex items-center gap-4 p-5 sm:p-6 text-left"
                >
                  <span
                    className={`grid place-items-center w-10 h-10 shrink-0 rounded-full transition-colors ${
                      on ? "bg-brand-300 text-ink" : "bg-surface-2 text-accent-copy"
                    }`}
                  >
                    <Check className="w-5 h-5" />
                  </span>
                  <span className={`flex-1 font-display text-lg font-semibold ${on ? "text-white" : "text-foreground"}`}>
                    {r.head}
                  </span>
                  <Plus
                    className={`w-5 h-5 transition-transform duration-300 ${on ? "rotate-45 text-brand-copy" : "text-muted"}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {on && r.detail && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-6 pl-[4.5rem] sm:pl-[5.25rem] text-muted leading-relaxed">
                        {r.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
