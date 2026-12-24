import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  ScanLine,
  Sparkles,
  Code2,
  PackageCheck,
  Gift,
  CheckCircle2,
  Check,
  Zap,
  BarChart3,
} from "lucide-react";
import Counter from "./ui/Counter";
import { solutions } from "../data/solutions";
import { products } from "../data/products";
import { industries } from "../data/industries";

const slides = [
  {
    id: 0,
    tab: "Custom Software",
    icon: Code2,
    image: "/assets/custom-digital-solutions-2.png",
    title: "Custom Digital Solutions",
    subtitle: "Build, automate & scale with custom software.",
    points: [
      "Tailor-made web & mobile applications",
      "Workflow automation & system integrations",
      "Architecture designed to scale with you",
    ],
    ctaText: "Get Started",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 1,
    tab: "Brand Protection",
    icon: ShieldCheck,
    image: "/assets/secure-your-product-light.png",
    title: "Secure Your Products",
    subtitle:
      "Advanced anti-counterfeiting & brand protection powered by intelligent QR & NFC.",
    points: [
      "Encrypted QR & NFC authentication",
      "Duplicate and fraudulent scan detection",
      "Instant verification for every customer",
    ],
    ctaText: "Get Started",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 2,
    tab: "Traceability",
    icon: PackageCheck,
    image: "/assets/end-to-end-traceability.png",
    title: "End-to-End Traceability",
    subtitle:
      "Track every step — from factory floor to customer’s hand with full visibility.",
    points: [
      "Batch-level tracking across the supply chain",
      "Live visibility from factory to shelf",
      "Audit-ready movement records",
    ],
    ctaText: "Request Demo",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 3,
    tab: "Loyalty & Rewards",
    icon: Gift,
    image: "/assets/custom-reward.png",
    title: "Engage & Reward Customers",
    subtitle:
      "Turn scans into loyalty — personalized rewards, gamification & insights.",
    points: [
      "Scan-to-reward campaigns",
      "Gamified loyalty programs",
      "Customer behaviour insights",
    ],
    ctaText: "Book Consultation",
    ctaLink: "/contact?type=consultation",
  },
  {
    id: 4,
    tab: "Quick Commerce",
    icon: Zap,
    image: "/assets/efewrg.png",
    title: "Quick Commerce Hub",
    subtitle:
      "Optimize product availability, dark store fulfillment & instant delivery growth.",
    points: [
      "Blinkit, Zepto & Instamart listing optimization",
      "Real-time inventory sync & stockout prevention",
      "Data-driven regional demand fulfillment",
    ],
    ctaText: "Explore Q-Commerce",
    ctaLink: "/quick-commerce",
  },
  {
    id: 5,
    tab: "AI Dashboard",
    icon: BarChart3,
    image: "/assets/blingreward-dashboard-1.png",
    title: "AI Dashboard & Analytics",
    subtitle:
      "Real-time telemetry, predictive demand modeling & automated threat scoring.",
    points: [
      "AI anomaly & counterfeit cluster detection",
      "Predictive demand & inventory velocity forecasting",
      "Geographic scan telemetry & executive KPI reports",
    ],
    ctaText: "Explore AI Dashboard",
    ctaLink: "/solutions/ai-dashboard",
  },
];

const keywords = [
  "QR Authentication",
  "Track & Trace",
  "Anti-Counterfeiting",
  "Loyalty & Rewards",
  "Digital Warranty",
  "Quick Commerce",
  "AI Dashboard",
  "RFID Inventory",
  "AI Chatbot",
  "ERP Integration",
  "Custom Apps",
];

const SLIDE_MS = 6500;
const pad = (n) => String(n).padStart(2, "0");

export default function HeroCarousel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [scan, setScan] = useState("idle"); // idle | scanning | verified
  const timers = useRef([]);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + slides.length) % slides.length),
    [],
  );

  const running = !hovering && !userPaused && scan === "idle" && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, running, next]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // interactive demo scan: idle -> scanning -> verified -> idle
  const runScan = () => {
    if (scan !== "idle") return;
    setScan("scanning");
    timers.current = [
      setTimeout(() => setScan("verified"), 1600),
      setTimeout(() => setScan("idle"), 4800),
    ];
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const slide = slides[index];
  const stats = [
    { n: solutions.length, label: "Core solutions" },
    { n: products.length, label: "Products" },
    { n: industries.length, label: "Industries served" },
  ];
  const loop = [...keywords, ...keywords];

  return (
    <section
      onKeyDown={onKeyDown}
      className="relative overflow-hidden bg-hero-light text-foreground"
      aria-roledescription="carousel"
      aria-label="Featured solutions"
    >
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <div className="absolute -top-40 right-[-12rem] w-[42rem] h-[42rem] rounded-full bg-brand-500/15 blur-3xl animate-blob" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-14 pb-10 lg:pt-20 lg:pb-14">
        <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-14 lg:gap-12 items-center">
          {/* ================= TEXT ================= */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 rounded-full hero-glass pl-3 pr-4 py-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-brand-copy"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand-300 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-300" />
              </span>
              Smart Product Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[2.5rem] sm:text-5xl xl:text-[3.6rem] font-bold leading-[1.04] text-foreground"
            >
              Revolutionize your brand’s{" "}
              <span className="gradient-text">product trust, traceability &amp; engagement</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted"
            >
              Secure your supply chain, engage customers, and build loyalty with a
              next-gen QR product intelligence and rewards platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <Link to="/contact?type=demo" className="group btn btn-mint !px-7 !py-4 !text-base">
                Get a Demo
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/solutions" className="btn btn-outline !px-7 !py-4 !text-base">
                Explore Solutions
              </Link>
            </motion.div>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {["Encrypted QR authentication", "No app download needed", "ERP-ready integrations"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-copy" />
                  {t}
                </li>
              ))}
            </ul>

            {/* real numbers pulled from your data files */}
            <dl className="mt-10 grid grid-cols-3 max-w-lg border-t border-line pt-7">
              {stats.map((s, i) => (
                <div key={s.label} className={i ? "pl-5 sm:pl-8 border-l border-line" : ""}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-4xl sm:text-[2.6rem] font-bold tabular-nums text-foreground">
                    <Counter to={s.n} />
                  </dd>
                  <p className="mt-1 text-xs sm:text-sm text-muted">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* ================= SHOWCASE ================= */}
          <div
            className="relative"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <div className="absolute -inset-6 rounded-[3rem] bg-brand-500/20 blur-3xl" aria-hidden />
            <div
              className="absolute -inset-5 rounded-full border border-dashed border-brand-300/20 hidden sm:block"
              style={{ animation: "heroSpin 60s linear infinite" }}
              aria-hidden
            />

            <div className="relative rounded-[2rem] hero-glass p-3 sm:p-4 shadow-glow">
              {/* tabs */}
              <div role="tablist" aria-label="Capabilities" className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 rounded-2xl bg-surface-2 p-1.5">
                {slides.map((s, i) => {
                  const on = i === index;
                  return (
                    <button
                      key={s.id}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setIndex(i)}
                      className={`relative overflow-hidden rounded-xl px-1 sm:px-1.5 py-2 sm:py-2.5 flex flex-col items-center gap-1.5 text-center transition-colors ${
                        on ? "bg-surface text-foreground shadow-md" : "text-muted hover:bg-surface-2 hover:text-foreground"
                      }`}
                    >
                      <s.icon className={`w-[18px] h-[18px] ${on ? "text-accent-copy" : ""}`} />
                      <span className="text-[0.65rem] sm:text-[0.72rem] font-semibold leading-tight line-clamp-1">{s.tab}</span>
                      {on && (
                        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-surface-2">
                          <span
                            key={index}
                            className="block h-full bg-brand-500"
                            style={{
                              animation: `heroFill ${SLIDE_MS}ms linear forwards`,
                              animationPlayState: running ? "running" : "paused",
                            }}
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* stage */}
              <div className="relative mt-3 grid place-items-center overflow-hidden rounded-2xl bg-surface p-4 aspect-[16/10]">
                <div className="absolute inset-0 bg-gradient-to-b from-surface to-surface-2/60" aria-hidden />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={index}
                    src={slide.image}
                    alt={slide.title}
                    initial={{ opacity: 0, scale: 0.94, x: 30 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.98, x: -30 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative max-h-full w-full object-contain"
                  />
                </AnimatePresence>

                <AnimatePresence>
                  {scan === "scanning" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-brand-500/5"
                    >
                      <span className="absolute left-4 right-4 h-0.5 rounded bg-brand-500 shadow-[0_0_16px_3px_rgba(79,124,255,0.7)] animate-scan" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* caption */}
              <div className="px-2 pt-5 pb-9 sm:pb-9" aria-live="polite">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-copy">
                  <span className="tabular-nums text-foreground">{pad(index + 1)}</span>
                  <span className="h-px w-6 bg-brand-200" />
                  <span className="tabular-nums text-muted">{pad(slides.length)}</span>
                  <span className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-[0.68rem] normal-case tracking-normal text-status-emerald">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="mt-3 text-2xl font-bold text-foreground">{slide.title}</h2>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{slide.subtitle}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-1">
                      {slide.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                          <span className="mt-0.5 grid place-items-center w-4 h-4 shrink-0 rounded-full bg-brand-300 text-ink">
                            <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <Link
                    to={slide.ctaLink}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-copy hover:text-foreground"
                  >
                    {slide.ctaText}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <div className="flex items-center gap-1.5">
                    {[
                      [userPaused ? Play : Pause, () => setUserPaused((v) => !v), userPaused ? "Play slideshow" : "Pause slideshow"],
                      [ChevronLeft, prev, "Previous slide"],
                      [ChevronRight, next, "Next slide"],
                    ].map(([Ic, fn, label]) => (
                      <button
                        key={label}
                        onClick={fn}
                        aria-label={label}
                        className="grid place-items-center w-9 h-9 rounded-full border border-line text-muted transition hover:bg-surface-2 hover:text-foreground"
                      >
                        <Ic className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* floating: interactive verify demo */}
            <div className="absolute -left-2 sm:-left-10 top-32 sm:top-24 z-10">
              <button
                onClick={runScan}
                aria-label="Try a demo scan"
                className="animate-float group flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-left shadow-2xl shadow-ink/40 ring-1 ring-ink/5 transition-all hover:-translate-y-0.5"
              >
                <span
                  className={`grid place-items-center w-9 h-9 rounded-xl transition-colors ${
                    scan === "verified" ? "bg-emerald-500/10 text-status-emerald" : "bg-surface-2 text-accent-copy"
                  }`}
                >
                  {scan === "verified" ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <ScanLine className={`w-5 h-5 ${scan === "scanning" ? "animate-pulse" : ""}`} />
                  )}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">
                    {scan === "idle" && "Try a demo scan"}
                    {scan === "scanning" && "Scanning…"}
                    {scan === "verified" && "Verified authentic"}
                  </span>
                  <span className="block text-xs text-muted">
                    {scan === "idle" && "Click to see verification"}
                    {scan === "scanning" && "Checking encrypted code"}
                    {scan === "verified" && "Genuine product · Batch #A21"}
                  </span>
                </span>
              </button>
            </div>

            <div className="absolute left-6 sm:left-10 -bottom-6 z-10 hidden sm:block">
              <div className="animate-float [animation-delay:1.5s] flex items-center gap-3 rounded-2xl theme-dark bg-ink px-4 py-3 shadow-2xl shadow-ink/50 ring-1 ring-white/15">
                <span className="grid place-items-center w-9 h-9 rounded-xl bg-gold-300/15 text-gold-300">
                  <Sparkles className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">Scan → Reward</span>
                  <span className="block text-xs text-muted">Loyalty in one tap</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CAPABILITY MARQUEE ================= */}
      <div
        className="marquee relative pb-24 pt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
        aria-hidden
      >
        <div className="marquee-track gap-3 pr-3">
          {loop.map((k, i) => (
            <span
              key={i}
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2 text-sm font-medium text-muted"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-300" />
              {k}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
