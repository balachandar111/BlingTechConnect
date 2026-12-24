import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Factory,
  Warehouse,
  Store,
  UserCheck,
  Gift,
  MessageCircle,
  MapPin,
  RotateCw,
  Check,
} from "lucide-react";
import Counter from "../ui/Counter";
import { solutions } from "../../data/solutions";
import { products } from "../../data/products";
import { services } from "../../data/services";
import { industries } from "../../data/industries";

/* ---------- shared demo state: scanning -> verified, on a loop ---------- */
function useScanDemo() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? "verified" : "scanning");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduce) return;
    setPhase("scanning");
    const t1 = setTimeout(() => setPhase("verified"), 2400);
    const t2 = setTimeout(() => setRun((n) => n + 1), 9000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [run, reduce]);

  return { phase, reduce, run, replay: () => setRun((n) => n + 1) };
}

const SIZE = 11;
const cells = Array.from({ length: SIZE * SIZE }, (_, i) => (i * 7 + (i % 5) * 3) % 4 !== 0);
const isFinder = (r, c) =>
  (r < 3 && c < 3) || (r < 3 && c > SIZE - 4) || (r > SIZE - 4 && c < 3);

/* ---------- centre card: the scan itself ---------- */
function ScanCard({ phase, reduce, run, replay }) {
  const verified = phase === "verified";
  return (
    <div className="relative rounded-[2rem] bg-surface p-6 text-foreground shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-line">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">Customer scans the pack</span>
        <button
          type="button"
          onClick={replay}
          aria-label="Replay the scan demo"
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <RotateCw className="h-3.5 w-3.5" /> Replay
        </button>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-2xl bg-white p-5">
        <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
          {cells.map((on, i) => {
            const r = Math.floor(i / SIZE);
            const c = i % SIZE;
            return (
              <span
                key={i}
                className={`aspect-square rounded-[2px] transition-colors duration-500 ${
                  isFinder(r, c) || on ? (verified ? "bg-indigo-700" : "theme-dark bg-ink") : "bg-transparent"
                }`}
              />
            );
          })}
        </div>
        {phase === "scanning" && !reduce && (
          <motion.span
            key={run}
            aria-hidden
            className="absolute left-3 right-3 h-[3px] rounded-full bg-signal shadow-[0_0_18px_4px_rgba(34,211,238,0.55)]"
            initial={{ top: "6%" }}
            animate={{ top: ["6%", "92%", "6%"] }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
        )}
      </div>

      <div aria-live="polite" className="mt-4 h-[4.5rem]">
        {verified ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-indigo-600 text-white">
              <BadgeCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-lg font-bold leading-tight">Authentic product</p>
              <p className="text-sm text-muted">Batch A21 · first scan of this code</p>
            </div>
          </motion.div>
        ) : (
          <div className="flex h-full items-center gap-3 text-muted">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-signal" />
            <p>
              <span className="font-semibold text-foreground">Checking this code…</span>
              <br />
              <span className="text-sm">Matching it against batch records</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- left card: supply chain lights up after verification ---------- */
const chain = [
  { icon: Factory, label: "Factory", note: "Batch A21 tagged" },
  { icon: Warehouse, label: "Warehouse", note: "Scanned in" },
  { icon: Store, label: "Retailer", note: "Shelf scan" },
  { icon: UserCheck, label: "Customer", note: "Verified" },
];

function ChainCard({ phase }) {
  const on = phase === "verified";
  return (
    <div className="rounded-[1.75rem] border border-line bg-surface p-6 backdrop-blur">
      <h3 className="text-base font-bold text-foreground">Where this pack has been</h3>
      <ol className="relative mt-5 space-y-5">
        <span className="absolute bottom-3 left-[1.15rem] top-3 w-px bg-line" aria-hidden />
        {chain.map((s, i) => (
          <li
            key={s.label}
            className="relative flex items-center gap-4 transition-opacity duration-500"
            style={{ opacity: on ? 1 : 0.4, transitionDelay: on ? `${i * 350}ms` : "0ms" }}
          >
            <span
              className="relative z-10 grid h-9 w-9 place-items-center rounded-full theme-dark bg-ink ring-1 ring-line transition-colors duration-500"
              style={{
                backgroundColor: on ? "var(--color-brand-600)" : undefined,
                transitionDelay: on ? `${i * 350}ms` : "0ms",
              }}
            >
              {on ? <Check className="h-4 w-4 text-white" /> : <s.icon className="h-4 w-4 text-muted" />}
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{s.label}</p>
              <p className="text-sm text-muted">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- right card: what the brand gets from the scan ---------- */
function RewardCard({ phase }) {
  const on = phase === "verified";
  const rows = [
    { icon: MapPin, k: "Scan location", v: "Chennai" },
    { icon: Gift, k: "Reward", v: "Cashback unlocked" },
    { icon: MessageCircle, k: "Follow-up", v: "WhatsApp message sent" },
  ];
  return (
    <div className="rounded-[1.75rem] border border-line bg-surface p-6 backdrop-blur">
      <h3 className="text-base font-bold text-foreground">What you learn and give back</h3>
      <ul className="mt-5 space-y-3">
        {rows.map((r, i) => (
          <li
            key={r.k}
            className="flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-500"
            style={{
              background: on ? "rgba(79,124,255,0.08)" : "rgba(79,124,255,0.03)",
              opacity: on ? 1 : 0.4,
              transitionDelay: on ? `${400 + i * 300}ms` : "0ms",
            }}
          >
            <span className={`grid h-9 w-9 place-items-center rounded-xl ${i === 1 ? "bg-signal text-ink" : "bg-surface-2 text-brand-copy"}`}>
              <r.icon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs text-muted">{r.k}</p>
              <p className="text-sm font-semibold text-foreground">{r.v}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted">Sample data for illustration</p>
    </div>
  );
}

const stats = [
  { n: solutions.length, label: "Brand solutions" },
  { n: products.length, label: "Ready-to-deploy products" },
  { n: services.length, label: "Advisory and tech services" },
  { n: industries.length, label: "Industries served" },
];

export default function HomeHero() {
  const demo = useScanDemo();

  return (
    <section className="relative overflow-hidden bg-hero-light text-foreground">
      {/* backdrop: faint grid + blue/cyan glow */}
      <div
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#4f7cff_1px,transparent_1px),linear-gradient(to_bottom,#4f7cff_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_100%)]"
        aria-hidden
      />
      <div className="absolute left-1/2 top-[-12rem] h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 lg:px-12 lg:pb-24 lg:pt-20">
        {/* Centered copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-brand-copy">
            <span className="h-2 w-2 rounded-full bg-signal" />
            QR authentication, traceability and rewards
          </p>

          <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.04] sm:text-6xl lg:text-7xl">
            Every product verified. Every scan builds a customer relationship.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Encrypted QR codes, supply-chain tracking and reward programs on one platform, so you can stop
            counterfeits and bring buyers back.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact?type=demo"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-signal px-8 py-4 text-base font-bold text-ink shadow-xl shadow-signal/20 transition-all hover:-translate-y-0.5 hover:bg-signal-600"
            >
              Book a demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex items-center justify-center rounded-full border border-line px-8 py-4 text-base font-semibold text-foreground transition-colors hover:border-brand-400 hover:bg-surface-2"
            >
              Explore solutions
            </Link>
          </div>
        </motion.div>

        {/* Stage: three cards that react to the same scan */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 grid max-w-6xl items-center gap-5 lg:mt-20 lg:grid-cols-[1fr_1.05fr_1fr] lg:gap-6"
        >
          <div className="order-2 lg:order-1 lg:translate-y-6">
            <ChainCard phase={demo.phase} />
          </div>
          <div className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
            <ScanCard {...demo} />
          </div>
          <div className="order-3 lg:translate-y-6">
            <RewardCard phase={demo.phase} />
          </div>
        </motion.div>
      </div>

      {/* Facts from your own data files */}
      <div className="relative border-t border-line">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4 md:divide-x md:divide-line lg:px-12">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-7 md:px-8 md:first:pl-0">
              <dt className="font-display text-4xl font-bold text-foreground">
                <Counter to={s.n} />
              </dt>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
