import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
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
];

const SLIDE_MS = 6500;
const pad = (n) => String(n).padStart(2, "0");

/* ---------- Button that gently follows the cursor ---------- */
function Magnetic({ children, className = "", strength = 0.22, ...link }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  const ref = useRef(null);

  const move = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={move}
      onMouseLeave={reset}
      className="inline-block"
    >
      <Link className={className} {...link}>
        {children}
      </Link>
    </motion.div>
  );
}

/* ---------- Word-by-word headline reveal ---------- */
function Headline({ text }) {
  const words = text.split(" ");
  return (
    <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.05] tracking-[-0.025em] text-slate-900">
      {words.map((w, i) => {
        const last = i === words.length - 1;
        return (
          <span key={i} className="inline-block overflow-hidden align-bottom pb-1.5 mr-[0.25em]">
            <motion.span
              className={`inline-block ${last ? "gradient-text" : ""}`}
              initial={{ y: "110%", opacity: 0, filter: "blur(6px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.05 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          </span>
        );
      })}
    </h1>
  );
}

export default function HeroCarousel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [scan, setScan] = useState("idle"); // idle | scanning | verified
  const heroRef = useRef(null);
  const timers = useRef([]);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + slides.length) % slides.length),
    [],
  );

  const running = !hovering && !userPaused && scan === "idle";
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, running, next]);

  // clear demo timers on unmount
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

  // pointer tracking: cursor spotlight + 3D tilt + parallax
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 70, damping: 18 });
  const sy = useSpring(py, { stiffness: 70, damping: 18 });
  const tilt = reduce ? 0 : 1;
  const rotateY = useTransform(sx, [0, 1], [-6 * tilt, 6 * tilt]);
  const rotateX = useTransform(sy, [0, 1], [5 * tilt, -5 * tilt]);
  const chipX = useTransform(sx, [0, 1], [-14 * tilt, 14 * tilt]);
  const chipY = useTransform(sy, [0, 1], [-10 * tilt, 10 * tilt]);
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${glowX} ${glowY}, rgba(99,102,241,0.12), transparent 65%)`;

  const onMove = (e) => {
    if (!heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  // arrow-key navigation when focus is inside the carousel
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

  return (
    <section
      ref={heroRef}
      onMouseMove={onMove}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        px.set(0.5);
        py.set(0.5);
      }}
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white"
      aria-roledescription="carousel"
      aria-label="Featured solutions"
    >
      {/* ---------- Background layers ---------- */}
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: spotlight }} aria-hidden />
      <div className="absolute -top-44 -right-32 w-[40rem] h-[40rem] rounded-full bg-indigo-300/30 blur-3xl animate-blob" aria-hidden />
      <div className="absolute top-60 -left-44 w-[30rem] h-[30rem] rounded-full bg-sky-300/25 blur-3xl animate-blob animation-delay-2000" aria-hidden />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-300/70 to-transparent" aria-hidden />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-14 pb-10 lg:pt-20 lg:pb-14">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-10 items-center min-h-[34rem]">
          {/* ================= TEXT ================= */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-indigo-100 bg-white/90 backdrop-blur pl-3 pr-4 py-1.5 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-indigo-700 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600" />
              </span>
              Smart Product Platform
            </motion.div>

            <div className="mt-6 min-h-[22rem] sm:min-h-[22.5rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={index} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }}>
                  {/* slide counter */}
                  <div className="mb-4 flex items-center gap-3 text-sm font-semibold text-slate-500">
                    <span className="grid place-items-center w-7 h-7 rounded-md bg-indigo-600/10 text-indigo-600">
                      <slide.icon className="w-4 h-4" />
                    </span>
                    <span className="tabular-nums text-slate-900">{pad(index + 1)}</span>
                    <span className="h-px w-8 bg-slate-300" />
                    <span className="tabular-nums">{pad(slides.length)}</span>
                    <span className="uppercase tracking-[0.14em] text-xs text-indigo-600">{slide.tab}</span>
                  </div>

                  <Headline text={slide.title} />

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.5 }}
                    className="mt-5 max-w-xl text-lg sm:text-xl leading-relaxed text-slate-600"
                  >
                    {slide.subtitle}
                  </motion.p>

                  <ul className="mt-6 space-y-2.5">
                    {slide.points.map((p, i) => (
                      <motion.li
                        key={p}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.09, duration: 0.45 }}
                        className="flex items-start gap-3 text-[0.95rem] font-medium text-slate-700"
                      >
                        <span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full bg-indigo-600 text-white">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <Magnetic
                to={slide.ctaLink}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/30 ring-1 ring-inset ring-white/20 transition-shadow hover:shadow-xl hover:shadow-indigo-600/40"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">{slide.ctaText}</span>
                <ArrowRight className="relative w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Magnetic>
              <Magnetic
                to="/solutions"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 backdrop-blur px-7 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                Explore Solutions
              </Magnetic>
            </div>

            {/* real numbers pulled from your data files */}
            <dl className="mt-10 grid grid-cols-3 max-w-xl divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur shadow-soft">
              {stats.map((s) => (
                <div key={s.label} className="px-4 sm:px-6 py-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-3xl font-bold tabular-nums text-slate-900">
                    <Counter to={s.n} />
                  </dd>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-500">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* ================= VISUAL ================= */}
          <div className="relative flex justify-center lg:justify-end" style={{ perspective: 1300 }}>
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative w-full max-w-md lg:max-w-[30rem]"
            >
              {/* rotating dashed ring */}
              <div
                className="absolute -inset-8 rounded-full border border-dashed border-indigo-300/50 hidden sm:block"
                style={{ animation: "heroSpin 40s linear infinite" }}
                aria-hidden
              />
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/25 via-blue-500/10 to-purple-500/20 blur-2xl" aria-hidden />

              <div className="relative rounded-[1.75rem] border border-white/90 bg-white/70 backdrop-blur-xl shadow-2xl shadow-indigo-900/15 ring-1 ring-slate-900/5 overflow-hidden">
                {/* window header */}
                <div className="flex items-center justify-between border-b border-slate-200/70 bg-white/70 px-5 py-3">
                  <div className="flex gap-1.5" aria-hidden>
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{slide.tab}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[0.7rem] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live
                  </span>
                </div>

                <div className="relative grid place-items-center p-6 aspect-[1/0.88] bg-gradient-to-b from-white/40 to-indigo-50/40">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={index}
                      src={slide.image}
                      alt={slide.title}
                      initial={{ opacity: 0, scale: 0.92, x: 40 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.97, x: -40 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="max-h-full w-full object-contain"
                    />
                  </AnimatePresence>

                  {/* scan overlay for the demo */}
                  <AnimatePresence>
                    {scan === "scanning" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-indigo-500/5"
                      >
                        <span className="absolute left-4 right-4 h-0.5 rounded bg-indigo-500 shadow-[0_0_16px_3px_rgba(99,102,241,0.7)] animate-scan" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* floating: interactive verify demo */}
              <motion.div style={{ x: chipX, y: chipY }} className="absolute -left-3 sm:-left-10 top-16">
                <button
                  onClick={runScan}
                  aria-label="Try a demo scan"
                  className="animate-float group flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 text-left shadow-xl shadow-indigo-900/10 ring-1 ring-slate-900/5 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  <span
                    className={`grid place-items-center w-9 h-9 rounded-lg transition-colors ${
                      scan === "verified" ? "bg-green-50 text-green-600" : "bg-indigo-50 text-indigo-600"
                    }`}
                  >
                    {scan === "verified" ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <ScanLine className={`w-5 h-5 ${scan === "scanning" ? "animate-pulse" : ""}`} />
                    )}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">
                      {scan === "idle" && "Try a demo scan"}
                      {scan === "scanning" && "Scanning…"}
                      {scan === "verified" && "Verified authentic"}
                    </span>
                    <span className="block text-xs text-slate-500">
                      {scan === "idle" && "Click to see verification"}
                      {scan === "scanning" && "Checking encrypted code"}
                      {scan === "verified" && "Genuine product · Batch #A21"}
                    </span>
                  </span>
                </button>
              </motion.div>

              <motion.div style={{ x: chipX, y: chipY }} className="absolute -right-3 sm:-right-8 bottom-12 hidden sm:block">
                <div className="animate-float [animation-delay:1.5s] flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-indigo-900/10 ring-1 ring-slate-900/5">
                  <span className="grid place-items-center w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">Scan → Reward</span>
                    <span className="block text-xs text-slate-500">Loyalty in one tap</span>
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ================= SLIDE SELECTOR ================= */}
        <div className="mt-12 flex items-stretch gap-3">
          <div className="grid grid-cols-4 gap-2 sm:gap-3 flex-1">
            {slides.map((s, i) => {
              const on = i === index;
              return (
                <button
                  key={s.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Show slide: ${s.tab}`}
                  aria-current={on}
                  className={`group relative overflow-hidden rounded-2xl border px-3 sm:px-4 py-3.5 text-left transition-all duration-300 ${
                    on
                      ? "border-indigo-200 bg-white shadow-lg shadow-indigo-900/10 ring-1 ring-indigo-100"
                      : "border-slate-200/80 bg-white/60 hover:bg-white hover:border-indigo-100 hover:shadow-md"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`grid place-items-center w-9 h-9 shrink-0 rounded-lg transition-colors ${
                        on
                          ? "bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/30"
                          : "bg-slate-100 text-slate-500 group-hover:text-indigo-600"
                      }`}
                    >
                      <s.icon className="w-4 h-4" />
                    </span>
                    <span className="hidden sm:block min-w-0">
                      <span
                        className={`block text-[0.65rem] font-bold tabular-nums tracking-widest ${
                          on ? "text-indigo-600" : "text-slate-400"
                        }`}
                      >
                        {pad(i + 1)}
                      </span>
                      <span
                        className={`block text-sm font-semibold leading-tight ${
                          on ? "text-slate-900" : "text-slate-500"
                        }`}
                      >
                        {s.tab}
                      </span>
                    </span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-100">
                    {on && (
                      <span
                        key={`${index}`}
                        className="block h-full bg-gradient-to-r from-indigo-600 to-blue-500"
                        style={{
                          animation: `heroFill ${SLIDE_MS}ms linear forwards`,
                          animationPlayState: running ? "running" : "paused",
                        }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {[
              [userPaused ? Play : Pause, () => setUserPaused((v) => !v), userPaused ? "Play slideshow" : "Pause slideshow"],
              [ChevronLeft, prev, "Previous slide"],
              [ChevronRight, next, "Next slide"],
            ].map(([Ic, fn, label]) => (
              <button
                key={label}
                onClick={fn}
                aria-label={label}
                className="grid place-items-center w-11 h-11 rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-600 hover:shadow-md"
              >
                <Ic className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroFill { from { width: 0% } to { width: 100% } }
        @keyframes heroSpin { to { transform: rotate(360deg) } }
      `}</style>
    </section>
  );
}