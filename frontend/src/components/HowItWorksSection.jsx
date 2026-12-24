import { useEffect, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";
import { Tag, ScanLine, Megaphone, TrendingUp, Check, MapPin } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const steps = [
  { icon: Tag, title: "Tag Your Products", desc: "Assign unique QR to every product/batch/box." },
  { icon: ScanLine, title: "Track Scans & Movements", desc: "Capture events across channels — store, warehouse, customer." },
  { icon: Megaphone, title: "Launch Engagement Campaigns", desc: "Send restock, rewards, referrals via WhatsApp/SMS." },
  { icon: TrendingUp, title: "Convert Better & Re-Order Faster", desc: "Optimize offers, reduce churn, grow repeat revenue." },
];

const STEP_MS = 4500;

/* ---- Visual panels, one per step ---- */
function QrVisual() {
  const cells = Array.from({ length: 81 }, (_, i) => ((i * 7 + (i % 5) * 3) % 4 !== 0));
  const finder = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
  return (
    <div className="relative w-56 h-56 rounded-2xl bg-white p-5 shadow-xl border border-line">
      <div className="grid grid-cols-9 gap-[3px] w-full h-full">
        {cells.map((on, i) => {
          const r = Math.floor(i / 9), c = i % 9;
          return (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.008 }}
              className={`rounded-[2px] ${finder(r, c) || on ? "theme-dark bg-ink" : "bg-white"}`}
            />
          );
        })}
      </div>
      <span className="absolute left-3 right-3 h-0.5 rounded bg-brand-500 shadow-[0_0_12px_2px_rgba(79,124,255,0.7)] animate-scan" />
    </div>
  );
}

function TrackVisual() {
  const events = [
    ["Factory", "Batch #A21 tagged"],
    ["Warehouse", "Scanned in · Chennai"],
    ["Retailer", "Shelf scan · Bengaluru"],
    ["Customer", "Verified & rewarded"],
  ];
  return (
    <div className="w-72 rounded-2xl bg-surface p-5 shadow-xl border border-line">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">Live scan events</p>
      <ul className="mt-4 space-y-4">
        {events.map(([a, b], i) => (
          <motion.li
            key={a}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.25 }}
            className="flex items-center gap-3"
          >
            <span className="grid place-items-center w-8 h-8 rounded-full bg-surface-2 text-accent-copy">
              <MapPin className="w-4 h-4" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">{a}</span>
              <span className="block text-xs text-muted">{b}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function CampaignVisual() {
  return (
    <div className="w-72 space-y-3">
      {[
        ["Your tea is running low. Reorder now & get 10% back 🎁", "left"],
        ["Scratch & win: you earned ₹50 cashback!", "left"],
      ].map(([t], i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2 + i * 0.5 }}
          className="rounded-2xl rounded-tl-sm bg-surface p-4 text-sm text-foreground shadow-xl border border-line"
        >
          {t}
          <span className="mt-2 flex items-center gap-1 text-[11px] text-muted">
            <Check className="w-3 h-3 text-green-500" /> Delivered via WhatsApp
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function GrowthVisual() {
  const bars = [28, 40, 36, 54, 66, 82];
  return (
    <div className="w-72 rounded-2xl bg-surface p-5 shadow-xl border border-line">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Repeat orders</p>
        <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-xs font-semibold text-status-green">↑ growing</span>
      </div>
      <div className="mt-5 flex h-36 items-end gap-2">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
            className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-300"
          />
        ))}
      </div>
    </div>
  );
}

const visuals = [QrVisual, TrackVisual, CampaignVisual, GrowthVisual];

export default function HowItWorksSection() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (!inView || hover) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, inView, hover]);

  const Visual = visuals[active];

  return (
    <section id="how-it-works" ref={ref} className="py-20 lg:py-28 bg-canvas-alt">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple 4-Step Flow"
          title="How It"
          highlight="Works"
          subtitle="From tagging products to driving repeat revenue — everything happens in four clear, powerful steps."
        />

        <div
          className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-stretch"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <ol className="space-y-3">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title}>
                  <button
                    onClick={() => setActive(i)}
                    aria-current={on}
                    className={`relative w-full text-left flex gap-4 rounded-3xl border p-5 transition-all duration-300 overflow-hidden ${
                      on
                        ? "bg-surface border-line shadow-lg shadow-ink/5"
                        : "bg-surface/50 border-transparent hover:bg-surface"
                    }`}
                  >
                    <span
                      className={`grid place-items-center w-11 h-11 shrink-0 rounded-2xl font-bold transition-colors ${
                        on ? "theme-dark bg-ink text-brand-copy" : "bg-surface border border-line text-muted"
                      }`}
                    >
                      {i < active ? <Check className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-accent-copy">
                        Step {i + 1}
                      </span>
                      <span className={`block text-lg font-bold ${on ? "text-foreground" : "text-muted"}`}>
                        {s.title}
                      </span>
                      <span className="block mt-1 text-muted leading-snug">{s.desc}</span>
                    </span>
                    {on && !hover && inView && (
                      <motion.span
                        key={active}
                        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-brand-500 to-blue-500"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="relative min-h-[22rem] rounded-[2rem] bg-ink-glow grid place-items-center overflow-hidden p-8 shadow-xl shadow-ink/20">
            <div className="absolute inset-0 bg-grid-dark" aria-hidden />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <Visual />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
