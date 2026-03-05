// src/pages/services/BusinessStrategy.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  LineChart,
  Target,
  Zap,
  Shield,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { services } from "../../data/services";

const service = services.find((s) => s.path === "/services/business-strategy");

if (!service) {
  // Fallback if data is missing
  service = {
    title: "Business Strategy Preparation",
    subtitle: "From Vision to Execution",
    description:
      "We work closely with founders and leadership teams to prepare data-driven business strategies aligned with growth, profitability, and scalability goals.",
    icon: "LineChart",
    focusAreas: [
      "Revenue model optimization",
      "Digital transformation planning",
      "Process automation strategy",
      "Risk & scalability assessment",
    ],
  };
}

export default function BusinessStrategy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-8 md:py-10 lg:py-12 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="w-full text-center md:text-left"
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-teal-700 font-medium border border-teal-100 shadow-sm">
              <LineChart className="w-5 h-5" />
              Strategy & Growth Service
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              {service.title}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto md:mx-0 leading-relaxed mb-10">
              {service.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-teal-700 hover:to-cyan-700 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Strategy Session
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#focus-areas"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-teal-600 text-teal-700 rounded-xl font-semibold hover:bg-teal-50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                See Focus Areas
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Description */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.p
            className="text-xl md:text-2xl leading-relaxed text-gray-700 text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {service.description}
          </motion.p>
        </div>
      </section>

      {/* Focus Areas */}
      <section
        id="focus-areas"
        className="py-20 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-gray-50 to-white"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
              Focus Areas
            </h2>
            <p className="text-xl text-gray-600">
              Key pillars we build into every strategic plan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {service.focusAreas.map((area, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <Target className="w-7 h-7 text-teal-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium text-gray-800">
                    {area}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        headline="Ready to Turn Vision into Execution?"
        subtext="Let’s create a data-driven strategy focused on growth, profitability, scalability, and risk management — tailored to your business goals."
        primaryCta="Begin Strategy Planning"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
