// src/pages/services/QuickCommerceOptimization.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import { CheckCircle2, Zap, ArrowRight } from "lucide-react";
import CTASection from "../../components/CTASection";
import { services } from "../../data/services";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/efewrg.png";

const service = services.find(
  (s) => s.path === "/services/quick-commerce-optimization",
);

const platformLogos = {
  Blinkit: "/assets/blinkit.png",
  Zepto: "/assets/zepto.png",
  Instamart: "/assets/swiggy.png",
};

export default function QuickCommerceOptimization() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Quick Commerce Optimization Services | Blinkit, Zepto Growth
        </title>
        <meta
          name="description"
          content="Optimize your brand performance on quick commerce platforms like Blinkit, Zepto, and Swiggy Instamart with better visibility, inventory, and conversions."
        />
        <meta
          name="keywords"
          content="quick commerce optimization, blinkit growth, zepto marketing, instamart strategy"
        />
      </Helmet>

      <div className="min-h-screen bg-surface text-foreground">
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
                <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-brand-copy text-sm font-medium mb-4">
                  <Zap className="w-4 h-4" />
                  Quick Commerce Optimization
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-white">
                  {service?.title ?? "Quick Commerce Optimization"}
                </h1>
                <p className="text-lg md:text-xl text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {service?.subtitle ??
                    "Drive visibility, conversions, and profitability across Blinkit, Zepto, and Instamart."}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="btn btn-mint !gap-3 !px-7 !py-3.5"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Start Growth Plan
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    href="#services-in"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn btn-outline-dark !gap-3 !px-7 !py-3.5"
                  >
                    View Services
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="flex justify-center lg:justify-end"
              >
                <img
                  src={bannerImg}
                  alt="Quick Commerce Optimization"
                  className="w-full max-w-md object-contain rounded-3xl bg-surface p-5 shadow-glow ring-1 ring-white/20"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Description */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
          <div className="max-w-5xl mx-auto">
            <motion.p
              className="text-xl md:text-2xl leading-relaxed text-foreground text-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {service.description}
            </motion.p>
          </div>
        </section>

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

            <div className="grid gap-4 md:grid-cols-2">
              {service?.servicesInclude?.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 bg-surface border border-line rounded-2xl shadow-sm flex gap-3 items-start"
                >
                  <CheckCircle2 className="w-6 h-6 text-status-green shrink-0 mt-1" />
                  <span className="text-foreground text-lg font-medium">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-20 px-5 sm:px-8 bg-surface text-center">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              Platforms We Work With
            </motion.h2>

            <motion.p
              className="text-muted text-lg mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Powering growth across leading quick-commerce platforms
            </motion.p>

            <div className="flex flex-wrap lg:flex-nowrap justify-center items-center gap-x-12 gap-y-10">
              {(service?.partnerships ?? ["Blinkit", "Zepto", "Instamart"]).map(
                (platform, i) => (
                  <motion.div
                    key={platform}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group flex flex-col items-center"
                  >
                    <motion.img
                      src={platformLogos[platform]}
                      alt={platform}
                      className="h-10 sm:h-10 md:h-12 object-contain grayscale opacity-80 
                         group-hover:grayscale-0 group-hover:opacity-100 
                         transition duration-300"
                      whileHover={{ scale: 1.1 }}
                    />

                    <span className="mt-3 text-sm md:text-base text-muted group-hover:text-foreground transition">
                      {platform}
                    </span>
                  </motion.div>
                ),
              )}
            </div>
          </div>
        </section>
        <CTASection
          headline="Ready to Dominate Quick Commerce?"
          subtext="We’ll help you win the 10-minute delivery game with optimized discoverability and conversions."
          primaryCta="Get Started"
          primaryLink="/contact"
        />
      </div>
    </>
  );
}
