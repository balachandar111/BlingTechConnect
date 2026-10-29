import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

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
    <section id="why-us" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Brands Choose"
          highlight="Bling Tech Connect"
        />

        <ul className="space-y-3">
          {reasons.map((r, i) => {
            const on = open === i;
            return (
              <li
                key={r.head}
                className={`rounded-2xl border bg-white transition-all duration-300 ${
                  on ? "border-indigo-200 shadow-lg shadow-indigo-900/5" : "border-slate-200 hover:border-indigo-100"
                }`}
              >
                <button
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  className="w-full flex items-center gap-4 p-5 sm:p-6 text-left"
                >
                  <span
                    className={`grid place-items-center w-9 h-9 shrink-0 rounded-full transition-colors ${
                      on ? "bg-indigo-600 text-white" : "bg-green-50 text-green-600"
                    }`}
                  >
                    <Check className="w-5 h-5" />
                  </span>
                  <span className="flex-1 text-lg font-semibold text-slate-900">{r.head}</span>
                  <Plus
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${on ? "rotate-45 text-indigo-600" : ""}`}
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
                      <p className="px-5 sm:px-6 pb-6 pl-[4.25rem] sm:pl-[4.75rem] text-slate-600 leading-relaxed">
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
