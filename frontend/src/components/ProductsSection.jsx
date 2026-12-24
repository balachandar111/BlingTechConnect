import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";
import { products } from "../data/products";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const CATEGORIES = [
  "All Products",
  "Order & Supply Chain",
  "AI & Automation",
  "RFID & Stock",
  "Apps & Loyalty",
];

export default function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState("All Products");

  const filteredProducts = products.filter((p) => {
    if (activeFilter === "All Products") return true;
    if (activeFilter === "Order & Supply Chain") return p.id === 1;
    if (activeFilter === "AI & Automation") return p.id === 2;
    if (activeFilter === "RFID & Stock") return p.id === 3;
    if (activeFilter === "Apps & Loyalty") return p.id === 4 || p.id === 5;
    return true;
  });

  return (
    <section id="products" className="relative py-20 lg:py-28 bg-canvas-alt overflow-hidden">
      {/* Ambient background glows */}
      <div
        className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-brand-100/40 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute bottom-10 -right-32 w-96 h-96 rounded-full bg-cyan-100/35 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-dots opacity-[0.3] pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <SectionHeading
            align="left"
            eyebrow="Modular Tools"
            title="Our"
            highlight="Product Suite"
            subtitle="From QR-powered loyalty to AI automation and RFID tracking — modular tools built for scalable growth."
            className="!mb-0"
          />
          <Reveal className="shrink-0">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-xs transition-all hover:border-brand-400 hover:bg-brand-50/70 hover:shadow-soft"
            >
              View all products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-brand-600" />
            </Link>
          </Reveal>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const on = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  on
                    ? "text-white shadow-md shadow-brand-500/25"
                    : "bg-white text-muted border border-slate-200/80 hover:border-brand-300 hover:text-foreground hover:shadow-xs"
                }`}
              >
                {on && (
                  <motion.div
                    layoutId="productFilterActive"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-cyan-500"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {on && <Sparkles className="w-3.5 h-3.5" />}
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* 6-col grid: rows of 3, and a last row of 2 stretches to fill */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p, i) => {
              const isTwoCols = filteredProducts.length % 3 === 2 && i >= filteredProducts.length - 2;
              const isSingleCol = filteredProducts.length === 1;
              const spanClass = isSingleCol
                ? "lg:col-span-6 max-w-xl mx-auto w-full"
                : isTwoCols
                ? "lg:col-span-3"
                : "lg:col-span-2";

              return (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  className={spanClass}
                >
                  <ProductCard {...p} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
