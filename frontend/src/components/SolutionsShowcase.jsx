import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { solutions } from "../data/solutions";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";
import SpotlightCard from "./ui/SpotlightCard";

/** Horizontal snap carousel of solution cards, with arrows + scroll progress. */
export default function SolutionsShowcase() {
  const scroller = useRef(null);
  const [progress, setProgress] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir) => {
    const el = scroller.current;
    const card = el.querySelector("[data-card]");
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="solutions" className="py-20 lg:py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <SectionHeading
              align="left"
              eyebrow="Core Solutions"
              title="Our"
              highlight="Core Solutions"
              subtitle="Secure your supply chain, protect authenticity, engage customers, and gain retail intelligence — all powered by advanced QR-based product intelligence."
            />
          </div>
          <div className="flex gap-2 mb-14 lg:mb-16">
            {[[ArrowLeft, -1, edge.start, "Previous"], [ArrowRight, 1, edge.end, "Next"]].map(([Ic, d, off, l]) => (
              <button
                key={l}
                onClick={() => go(d)}
                disabled={off}
                aria-label={`${l} solutions`}
                className="grid place-items-center w-12 h-12 rounded-full border border-slate-300 bg-white text-slate-700 transition hover:bg-indigo-600 hover:text-white hover:border-indigo-600 disabled:opacity-35 disabled:pointer-events-none"
              >
                <Ic className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>

        <div
          ref={scroller}
          onScroll={update}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 -mx-6 px-6 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {solutions.map((s, i) => (
            <SpotlightCard
              as={Link}
              to={s.path}
              key={s.id}
              data-card
              className="group snap-start shrink-0 w-[19rem] sm:w-[24rem] flex flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-lift"
            >
              <div className="flex items-start justify-between">
                <span className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon name={s.icon} fallback="Shield" className="w-7 h-7" strokeWidth={1.7} />
                </span>
                <span className="text-5xl font-bold tabular-nums text-slate-100 transition-colors group-hover:text-indigo-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold leading-snug text-slate-900 group-hover:text-indigo-700 transition-colors">
                {s.title}
              </h3>
              <p className="mt-1.5 font-medium text-indigo-600">{s.subtitle}</p>

              <ul className="mt-5 space-y-2.5">
                {s.benefits?.slice(0, 3).map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-indigo-500" />
                    {b}
                  </li>
                ))}
              </ul>

              <span className="mt-auto pt-7 inline-flex items-center font-semibold text-indigo-600 group-hover:text-indigo-800">
                Explore
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </SpotlightCard>
          ))}
        </div>

        {/* progress */}
        <div className="mt-4 h-1 w-full rounded-full bg-slate-200 overflow-hidden" aria-hidden>
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 transition-[width] duration-150"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
