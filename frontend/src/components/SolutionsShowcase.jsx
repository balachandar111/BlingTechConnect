import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Zap,
} from "lucide-react";
import { solutions } from "../data/solutions";
import { products } from "../data/products";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";
import SpotlightCard from "./ui/SpotlightCard";
import Reveal from "./ui/Reveal";

export default function SolutionsShowcase() {
  // activeTab: "solutions" | "products" - showcases both equally with rich interactive spotlight
  const [activeTab, setActiveTab] = useState("solutions");

  // Ordered list of items for each category
  const [orderedSolutions, setOrderedSolutions] = useState(() => solutions);
  const [orderedProducts, setOrderedProducts] = useState(() => products);

  // Debounce & cooldown references to make hover & click smooth and user-friendly
  const hoverTimeoutRef = useRef(null);
  const cooldownRef = useRef(false);

  // Current active list & setter
  const isSolutions = activeTab === "solutions";
  const currentItems = isSolutions ? orderedSolutions : orderedProducts;
  const setCurItems = isSolutions ? setOrderedSolutions : setOrderedProducts;

  // Moves the selected card to index 0 (the 01 Hero position)
  const handleSelect = (targetIndex) => {
    if (targetIndex === 0) return;

    setCurItems((prev) => {
      const next = [...prev];
      const temp = next[0];
      next[0] = next[targetIndex];
      next[targetIndex] = temp;
      return next;
    });

    // 550ms cooldown prevents unwanted reverse swaps if cursor rests over the new card
    cooldownRef.current = true;
    setTimeout(() => {
      cooldownRef.current = false;
    }, 550);
  };

  // Hover handler with 220ms hover intent delay for a calm, user-friendly experience
  const handleCardHover = (index) => {
    if (index === 0 || cooldownRef.current) return;

    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);

    hoverTimeoutRef.current = setTimeout(() => {
      handleSelect(index);
    }, 220);
  };

  const handleCardLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  // Click handler (instant swap)
  const handleCardClick = (index, e) => {
    if (index !== 0) {
      e.preventDefault();
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      handleSelect(index);
    }
  };

  const handleTabChange = (tab) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveTab(tab);
  };

  return (
    <section id="solutions" className="relative py-20 lg:py-28 bg-white overflow-hidden">
      {/* High-tech luminous ambient background glow mesh */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[72rem] h-[34rem] bg-gradient-to-b from-brand-50/80 via-blue-50/30 to-transparent blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-100/40 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-brand-100/35 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-dots opacity-[0.35] pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header & Interactive Category Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <SectionHeading
              align="left"
              eyebrow={isSolutions ? "Core Solutions" : "Product Suite"}
              title="Our"
              highlight={isSolutions ? "Core Solutions" : "Enterprise Products"}
              subtitle={
                isSolutions
                  ? "Secure your supply chain, protect authenticity, engage customers, streamline digital warranty, and unlock real-time AI intelligence."
                  : "Modular enterprise products engineered for real-time order visibility, AI automation, RFID accuracy, custom apps, and loyalty rewards."
              }
              className="!mb-0"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            {/* Interactive Equal Showcase Switcher */}
            <div className="flex items-center p-1.5 rounded-2xl bg-surface-2 border border-brand-200/70 shadow-xs">
              <button
                type="button"
                onClick={() => handleTabChange("solutions")}
                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isSolutions
                    ? "text-white shadow-md shadow-brand-500/25"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {isSolutions && (
                  <motion.div
                    layoutId="showcaseCategory"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-cyan-500"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Sparkles className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Solutions ({solutions.length})</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange("products")}
                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  !isSolutions
                    ? "text-white shadow-md shadow-brand-500/25"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {!isSolutions && (
                  <motion.div
                    layoutId="showcaseCategory"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-cyan-500"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Layers className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Products ({products.length})</span>
              </button>
            </div>

            {/* Direct Link to Index */}
            <Link
              to={isSolutions ? "/solutions" : "/products"}
              className="group inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-xs transition-all hover:border-brand-400 hover:bg-brand-50/70 hover:shadow-soft"
            >
              View all {isSolutions ? "solutions" : "products"}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-brand-600" />
            </Link>
          </div>
        </div>

        {/* 
          Bento grid container with [grid-auto-flow:dense].
          Showcases both Solutions and Products with equal spotlight prominency.
          Index 0 is the wide hero card (lg:col-span-2) with detailed data and circular animation.
          Hovering or clicking any card smoothly moves it into the 01 place with a round spring animation.
        */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 [grid-auto-flow:dense]"
          >
            {currentItems.map((s, i) => {
              const isHero = i === 0;
              const span = isHero ? "lg:col-span-2" : "col-span-1";

              return (
                <motion.div
                  layout
                  key={`${activeTab}-${s.id}`}
                  layoutId={`card-${activeTab}-${s.id}`}
                  transition={{
                    layout: {
                      type: "spring",
                      stiffness: 190,
                      damping: 24,
                      mass: 0.85,
                    },
                  }}
                  className={`h-full ${span}`}
                >
                  {isHero ? (
                    /* ================= 01 HERO SPOTLIGHT CARD ================= */
                    <SpotlightCard
                      dark={false}
                      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-brand-200/90 bg-white/95 p-7 sm:p-9 shadow-[0_16px_48px_-12px_rgba(79,124,255,0.18)] hover:shadow-[0_24px_56px_-12px_rgba(79,124,255,0.25)] transition-all duration-300"
                    >
                      {/* Vibrant Top Accent Strip */}
                      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-600 via-cyan-400 to-indigo-600" />

                      {/* Luminous internal ambient gradient */}
                      <div
                        className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-brand-100/50 via-cyan-50/40 to-transparent blur-3xl pointer-events-none"
                        aria-hidden
                      />

                      {/* Subtle Circular Radar Watermark in background */}
                      <div
                        className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full border border-brand-200/60 pointer-events-none flex items-center justify-center opacity-60"
                        aria-hidden
                      >
                        <div className="w-56 h-56 rounded-full border border-dashed border-brand-300/40 animate-[spin_40s_linear_infinite]" />
                        <div className="w-36 h-36 rounded-full border border-cyan-300/40" />
                        <div
                          className="absolute inset-0 rounded-full animate-[spin_6s_linear_infinite]"
                          style={{
                            background:
                              "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(79, 124, 255, 0.12) 360deg)",
                          }}
                        />
                      </div>

                      {/* Circular Ripple Wave on Arrival */}
                      <motion.span
                        key={`circle-wave-${activeTab}-${s.id}`}
                        initial={{ scale: 0.25, opacity: 0.8 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute top-12 left-12 w-64 h-64 rounded-full border-2 border-brand-400/60 pointer-events-none"
                      />

                      {/* Top Bar: Icon Container + Badges */}
                      <div className="relative z-10 flex items-start justify-between">
                        <div className="relative">
                          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-400 to-cyan-400 blur-sm opacity-50" />
                          <span className="relative grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-600 via-brand-500 to-cyan-500 text-white shadow-lg shadow-brand-500/30 transition-transform duration-300 group-hover:scale-105">
                            <Icon
                              name={s.icon}
                              fallback={isSolutions ? "Shield" : "Package"}
                              className="w-7 h-7"
                              strokeWidth={1.8}
                            />
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700 shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
                            SPOTLIGHT 01 · {isSolutions ? "SOLUTION" : "PRODUCT"}
                          </span>
                          <span className="font-display text-5xl sm:text-6xl font-extrabold tabular-nums text-brand-500/20 group-hover:text-brand-500/35 transition-colors">
                            {s.number || String(s.id).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="relative z-10 mt-6">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-2xl sm:text-3xl lg:text-[1.85rem] font-bold text-foreground tracking-tight leading-tight">
                            {s.title}
                          </h3>
                          {s.stats && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-brand-50 to-cyan-50 border border-brand-200 text-xs font-bold text-brand-700 shadow-2xs">
                              <Zap className="w-3.5 h-3.5 text-brand-600" />
                              {s.stats.value} · {s.stats.label}
                            </span>
                          )}
                        </div>

                        <p className="mt-2 font-semibold text-base text-brand-600">
                          {s.subtitle}
                        </p>

                        {/* Detailed Description in Hero Card */}
                        {(s.detailedDescription || s.description) && (
                          <p className="mt-3 leading-relaxed text-muted text-base max-w-3xl">
                            {s.detailedDescription || s.description}
                          </p>
                        )}

                        {/* Benefits / Capabilities Checklist in 2 columns */}
                        <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                          {(s.benefits || s.keyCapabilities || s.keyFeatures)?.slice(0, 4).map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full bg-emerald-100 text-emerald-600">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </span>
                              <span className="text-sm font-medium text-foreground leading-snug">
                                {b}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Card Footer */}
                      <div className="relative z-10 mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                        <Link
                          to={s.path}
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 text-white font-semibold text-sm px-6 py-2.5 shadow-md shadow-brand-500/25 hover:shadow-lg hover:shadow-brand-500/35 hover:-translate-y-0.5 transition-all"
                        >
                          Explore {isSolutions ? "Solution" : "Product"}
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>

                        <span className="text-xs font-semibold text-muted flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-brand-500" />
                          Hover or click other cards to spotlight
                        </span>
                      </div>
                    </SpotlightCard>
                  ) : (
                    /* ================= COMPANION CARDS ================= */
                    <SpotlightCard
                      dark={false}
                      onClick={(e) => handleCardClick(i, e)}
                      onMouseEnter={() => handleCardHover(i)}
                      onMouseLeave={handleCardLeave}
                      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.06)] hover:border-brand-300 hover:shadow-[0_16px_36px_-10px_rgba(79,124,255,0.18)] transition-all duration-300 cursor-pointer"
                    >
                      {/* Top Accent Line on hover */}
                      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-400 via-cyan-400 to-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Ambient Glow on hover */}
                      <div
                        className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-gradient-to-br from-brand-100/40 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        aria-hidden
                      />

                      <div>
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <span className="grid place-items-center w-13 h-13 rounded-2xl bg-brand-50/80 text-brand-600 border border-brand-100/90 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-cyan-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-brand-500/25 group-hover:scale-105">
                            <Icon
                              name={s.icon}
                              fallback={isSolutions ? "Shield" : "Package"}
                              className="w-6 h-6"
                              strokeWidth={1.7}
                            />
                          </span>

                          <span className="font-display text-4xl sm:text-5xl font-extrabold tabular-nums text-slate-200 group-hover:text-brand-300 transition-colors">
                            {s.number || String(s.id).padStart(2, "0")}
                          </span>
                        </div>

                        {/* Titles */}
                        <h3 className="mt-5 font-bold text-lg sm:text-xl text-foreground group-hover:text-brand-700 transition-colors leading-snug">
                          {s.title}
                        </h3>
                        <p className="mt-1.5 font-semibold text-xs sm:text-sm text-accent-copy">
                          {s.subtitle}
                        </p>

                        <p className="mt-2.5 text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">
                          {s.description}
                        </p>

                        {/* Checklist */}
                        <ul className="mt-4 space-y-2">
                          {(s.benefits || s.keyCapabilities || s.keyFeatures)?.slice(0, 3).map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-xs text-muted"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-brand-500" />
                              <span className="line-clamp-1">{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bottom Action Row */}
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          to={s.path}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 group-hover:text-brand-700 transition-colors"
                        >
                          Explore
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>

                        <span className="text-[11px] font-semibold text-slate-400 group-hover:text-brand-600 transition-colors flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-400 group-hover:scale-125 transition-transform" />
                          Click or hover to spotlight
                        </span>
                      </div>
                    </SpotlightCard>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
