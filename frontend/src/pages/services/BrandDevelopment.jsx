// src/pages/services/BrandDevelopment.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import CTASection from "../../components/CTASection";
import { services } from "../../data/services";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/Brand-Development-mobile.png";

const service = services.find((s) => s.path === "/services/brand-development");

export default function BrandDevelopment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Brand Development Services | Digital Brand Strategy</title>

        <meta
          name="description"
          content="Build a strong brand identity with our strategic brand development services including digital presence, engagement platforms, and technology solutions."
        />

        <meta
          name="keywords"
          content="brand development services, digital brand strategy, brand engagement technology"
        />
      </Helmet>
      <div className="min-h-screen bg-surface">
        {/* Hero */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-ink-glow text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-brand-500/20 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 glass rounded-full text-brand-copy text-sm font-semibold uppercase tracking-wider">
                  <Sparkles className="w-5 h-5" />
                  Brand Strategy Service
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-white">
                  {service.title}
                </h1>

                <p className="text-lg md:text-xl text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {service.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="btn btn-mint !gap-3 !px-7 !py-3.5"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Start Strategy Discussion
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#services-in"
                    className="btn btn-outline-dark !gap-3 !px-7 !py-3.5"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    See Services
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
                  alt="Brand Development Strategy"
                  className="w-full max-w-md lg:max-w-lg max-h-125 object-contain rounded-3xl bg-surface p-5 ring-1 ring-white/20 shadow-glow"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="py-20 px-5 bg-surface">
          <div className="max-w-5xl mx-auto">
            <motion.p
              className="text-xl md:text-2xl text-foreground text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              {service.description}
            </motion.p>
          </div>
        </section>

        {/* Services Include */}
        <section
          id="services-in"
          className="py-20 px-5 bg-linear-to-b from-canvas-alt to-surface"
        >
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-foreground text-center mb-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
            >
              Services Include
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-6">
              {service.servicesInclude.map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-surface p-6 rounded-xl shadow-sm border border-line flex items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-status-green shrink-0 mt-1" />
                  <span className="text-lg font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTASection
          headline="Ready to Strengthen Your Brand?"
          subtext="Let's build your digital roadmap and engagement strategy together."
          primaryCta="Get Started"
          primaryLink="/contact"
        />
      </div>
    </>
  );
}
