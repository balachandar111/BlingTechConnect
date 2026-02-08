// src/pages/Industries.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import * as LucideIcons from "lucide-react";
import { industries } from "../data/industries";
import CTASection from "../components/CTASection";

export default function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-indigo-700 font-medium border border-indigo-100 shadow-sm">
              <LucideIcons.Building2 className="w-5 h-5" />
              Industry Solutions
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              Industries We Serve
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-10">
              Delivering specialized QR-based traceability, anti-counterfeiting,
              and customer engagement solutions tailored to high-value sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {industries.map((industry) => {
              const Icon = LucideIcons[industry.icon] || LucideIcons.Building2;

              return (
                <motion.div
                  key={industry.id}
                  variants={itemVariants}
                  className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col"
                >
                  <div className="p-8 flex flex-col items-center text-center grow">
                    <div className="w-20 h-20 rounded-xl bg-linear-to-br from-indigo-50 to-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Icon
                        className="w-10 h-10 text-indigo-600"
                        strokeWidth={1.5}
                      />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-700 transition-colors">
                      {industry.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed grow">
                      {industry.description}
                    </p>
                  </div>

                  <div className="px-8 py-5 bg-linear-to-r from-indigo-50 to-blue-50 border-t border-gray-100 text-center">
                    <span className="text-indigo-700 font-medium group-hover:text-indigo-800 transition-colors">
                      Tailored Protection & Engagement →
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        headline="Ready to Protect & Engage Your Industry?"
        subtext="Whether you're in FMCG, pharma, retail, beverages, electronics, beauty, or logistics — we have specialized solutions built for your sector."
        primaryCta="Get Industry-Specific Demo"
        secondaryCta="Contact Us"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
