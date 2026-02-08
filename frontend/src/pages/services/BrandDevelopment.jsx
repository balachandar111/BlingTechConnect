// src/pages/services/BrandDevelopment.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import CTASection from "../../components/CTASection";
import { services } from "../../data/services";

const service = services.find((s) => s.path === "/services/brand-development");

export default function BrandDevelopment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-5 overflow-hidden bg-linear-to-br from-indigo-50 to-purple-50">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-indigo-700 font-medium border border-indigo-100">
              <Sparkles className="w-5 h-5" />
              Brand Strategy Service
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6">
              {service.title}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-10">
              {service.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.p
            className="text-xl md:text-2xl text-gray-700 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {service.description}
          </motion.p>
        </div>
      </section>

      {/* Services Include */}
      <section className="py-20 px-5 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            Services Include
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {service.servicesInclude.map((item, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-1" />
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
  );
}
