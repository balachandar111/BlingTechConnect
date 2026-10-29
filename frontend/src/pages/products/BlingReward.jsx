// src/pages/products/BlingReward.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Gift,
  QrCode,
  Heart,
  MessageSquare,
  Zap,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { products } from "../../data/products";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/bling-reward-banner-mobile.png";

let product = products.find((p) => p.path === "/products/bling-reward");

if (!product) {
  // Fallback if data is missing
  product = {
    title: "Bling Reward Platform",
    subtitle: "QR-Based Product Intelligence & Loyalty Engine",
    description:
      "Our flagship ecosystem combining anti-counterfeiting, traceability, customer engagement, cashback, gamification (scratch-to-win, spin-win), dealer incentives, and brand protection — all powered by dynamic QR codes.",
    icon: "Gift",
    keyFeatures: [
      "Encrypted QR authentication & rewards",
      "Cashback, scratch coupons, loyalty tiers",
      "WhatsApp/SMS campaign automation",
      "Product verification & first-party data",
      "B2B & B2C incentives",
    ],
    bestFor: ["FMCG", "Beverages", "Beauty", "Electronics", "Retail"],
  };
}

export default function BlingReward() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-14 md:py-16 lg:py-20 bg-linear-to-b from-rose-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-rose-300/25 blur-3xl animate-blob" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 bg-white/90 backdrop-blur rounded-full text-rose-700 text-sm font-semibold uppercase tracking-wider border border-rose-100 shadow-sm">
                <Gift className="w-5 h-5" />
                Flagship Loyalty Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-slate-900">
                {product.title}
              </h1>

              <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                {product.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <motion.a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-linear-to-r from-rose-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-rose-600/25 ring-1 ring-inset ring-white/15 hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Activate Bling Reward
                  <ArrowRight className="w-5 h-5" />
                </motion.a>

                <motion.a
                  href="#features"
                  className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition-all duration-300"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Discover Features
                </motion.a>
              </div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="flex justify-center lg:justify-end"
            >
              <img
                src={bannerImg}
                alt="Bling Reward Platform"
                className="w-full max-w-md lg:max-w-lg max-h-125 object-contain rounded-3xl bg-white/70 p-5 ring-1 ring-slate-900/5 shadow-2xl shadow-indigo-900/10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Description */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.p
            className="text-xl md:text-2xl leading-relaxed text-slate-700 text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {product.description}
          </motion.p>
        </div>
      </section>

      {/* Key Features */}
      <section
        id="features"
        className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-slate-50 to-white"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
              Core Features
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              The all-in-one platform for trust, traceability, and loyalty
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {product.keyFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-soft border border-slate-200/80 hover:-translate-y-1 hover:shadow-lift hover:border-rose-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  {idx === 0 && (
                    <QrCode className="w-7 h-7 text-rose-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 1 && (
                    <Gift className="w-7 h-7 text-rose-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 2 && (
                    <MessageSquare className="w-7 h-7 text-rose-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 3 && (
                    <Heart className="w-7 h-7 text-rose-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 4 && (
                    <Zap className="w-7 h-7 text-rose-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  <span className="text-lg font-medium text-slate-800">
                    {feature}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best For */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
              Best For
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {product.bestFor.map((tag, idx) => (
              <motion.span
                key={idx}
                className="px-6 py-3 bg-rose-50 text-rose-700 rounded-full text-base font-medium border border-rose-100 shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Navigation – Links to external website */}
      <section className="py-16 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-slate-50 to-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h3
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Explore Bling Reward Live
          </motion.h3>

          <p className="text-lg text-slate-600 mb-10 max-w-3xl mx-auto">
            Visit the dedicated Bling Reward platform to see demos, sign up for
            early access, or explore live campaigns.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <motion.a
              href="https://blingreward.com" // ← replace with your real external URL
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-linear-to-r from-rose-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-rose-600/25 ring-1 ring-inset ring-white/15 hover:shadow-xl hover:from-rose-700 hover:to-purple-700 transition-all duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Visit BlingReward.com
              <ExternalLink className="w-5 h-5" />
            </motion.a>

            <motion.a
              href="https://demo.blingreward.com" // ← optional demo / login page
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition-all duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Try Live Demo
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        headline="Ready to Launch Bling Reward?"
        subtext="Combine anti-counterfeiting, traceability, loyalty rewards, cashback, and gamification — all in one powerful QR-based platform."
        primaryCta="Get Bling Reward Demo"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
