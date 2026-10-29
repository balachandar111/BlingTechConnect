import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { solutions } from "../data/solutions";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

/** Interactive tabs: pick a solution, see what it does, jump to the page. */
export default function SolutionsSection() {
  const [active, setActive] = useState(0);
  const s = solutions[active];

  return (
    <section id="solutions" className="relative py-20 lg:py-28 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-50" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Solutions"
          title="Our"
          highlight="Core Solutions"
          subtitle="Secure your supply chain, protect authenticity, engage customers, and gain retail intelligence — all powered by advanced QR-based product intelligence."
        />

        <div className="grid lg:grid-cols-[22rem_1fr] gap-6 lg:gap-8">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Solutions"
            className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
          >
            {solutions.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.matchMedia("(hover:hover)").matches && setActive(i)}
                  className={`relative shrink-0 lg:shrink text-left flex items-center gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-200 min-w-[15rem] lg:min-w-0 ${
                    on
                      ? "bg-white border-indigo-200 shadow-lg shadow-indigo-900/5"
                      : "bg-transparent border-transparent hover:bg-white/70"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="solTab"
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-gradient-to-b from-indigo-600 to-blue-500"
                    />
                  )}
                  <span
                    className={`grid place-items-center w-10 h-10 shrink-0 rounded-xl transition-colors ${
                      on ? "bg-indigo-600 text-white" : "bg-white text-indigo-600 border border-slate-200"
                    }`}
                  >
                    <Icon name={item.icon} className="w-5 h-5" strokeWidth={1.8} />
                  </span>
                  <span className={`text-[15px] font-semibold leading-snug ${on ? "text-slate-900" : "text-slate-600"}`}>
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className="relative rounded-3xl bg-white border border-slate-200 shadow-xl shadow-indigo-900/5 p-7 sm:p-10 overflow-hidden min-h-[28rem]">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-indigo-100/70 blur-3xl" aria-hidden />
            <AnimatePresence mode="wait">
              <motion.div
                key={s.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="relative"
              >
                <p className="text-sm font-semibold text-indigo-600">{s.subtitle}</p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-4 text-slate-600 leading-relaxed text-lg max-w-2xl">
                  {s.description}
                </p>

                <div className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {s.benefits?.map((b) => (
                    <div key={b} className="flex items-start gap-2.5 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-indigo-500" />
                      <span className="leading-snug">{b}</span>
                    </div>
                  ))}
                </div>

                {s.useCases?.length > 0 && (
                  <div className="mt-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Popular use cases
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.useCases.map((u) => (
                        <span key={u} className="rounded-full bg-indigo-50 px-3.5 py-1.5 text-sm font-medium text-indigo-700">
                          {u}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <Link
                  to={s.path}
                  className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/25 hover:-translate-y-0.5 transition-all"
                >
                  Explore this solution
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
