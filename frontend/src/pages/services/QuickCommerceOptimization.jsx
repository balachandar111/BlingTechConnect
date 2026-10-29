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

      <div className="min-h-screen bg-white text-slate-800">
        {/* Hero */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-linear-to-b from-blue-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-blue-300/25 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-amber-700 border border-amber-200 text-sm font-medium shadow-sm mb-4">
                  <Zap className="w-4 h-4" />
                  Quick Commerce Optimization
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-slate-900">
                  {service?.title ?? "Quick Commerce Optimization"}
                </h1>
                <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {service?.subtitle ??
                    "Drive visibility, conversions, and profitability across Blinkit, Zepto, and Instamart."}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/25 ring-1 ring-inset ring-white/15 hover:shadow-xl transition-all duration-300"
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
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-all duration-300"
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
                  className="w-full max-w-md object-contain"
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
              {service.description}
            </motion.p>
          </div>
        </section>

        <section
          id="services-in"
          className="py-20 px-5 bg-linear-to-b from-slate-50 to-white"
        >
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 text-center mb-12"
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
                  className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex gap-3 items-start"
                >
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-1" />
                  <span className="text-slate-700 text-lg font-medium">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-20 px-5 sm:px-8 bg-white text-center">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4 text-slate-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              Platforms We Work With
            </motion.h2>

            <motion.p
              className="text-slate-600 text-lg mb-12"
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

                    <span className="mt-3 text-sm md:text-base text-slate-500 group-hover:text-slate-800 transition">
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
