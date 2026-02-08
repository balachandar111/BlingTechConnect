// src/pages/services/CloudServices.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Cloud,
  Server,
  Database,
  Gauge,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { services } from "../../data/services";

const service = services.find((s) => s.path === "/services/cloud-services");

if (!service) {
  // Fallback if data is missing
  service = {
    title: "Cloud Services & Infrastructure Management",
    subtitle: "Secure. Scalable. Always Available.",
    description:
      "Our cloud services help businesses deploy, manage, and scale applications efficiently with secure, high-performance infrastructure.",
    icon: "Cloud",
    cloudCapabilities: [
      "Cloud architecture design",
      "Server & database management",
      "Performance optimization",
      "Security & backup solutions",
    ],
  };
}

export default function CloudServices() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-sky-50 via-cyan-50 to-blue-50">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-cyan-700 font-medium border border-cyan-100 shadow-sm">
              <Cloud className="w-5 h-5" />
              Cloud & Infrastructure Service
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              {service.title}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-10">
              {service.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-cyan-700 hover:to-blue-700 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Scale Your Cloud Today
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-cyan-600 text-cyan-700 rounded-xl font-semibold hover:bg-cyan-50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                See Cloud Capabilities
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

      {/* Cloud Capabilities */}
      <section
        id="capabilities"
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
              Cloud Capabilities
            </h2>
            <p className="text-xl text-gray-600">
              Secure, scalable, and optimized infrastructure for your business
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {service.cloudCapabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-cyan-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  {idx === 0 && (
                    <Cloud className="w-7 h-7 text-cyan-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 1 && (
                    <Server className="w-7 h-7 text-cyan-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 2 && (
                    <Database className="w-7 h-7 text-cyan-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 3 && (
                    <Gauge className="w-7 h-7 text-cyan-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  <span className="text-lg font-medium text-gray-800">
                    {cap}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        headline="Ready for Secure & Scalable Cloud Infrastructure?"
        subtext="Deploy, manage, and optimize your applications with enterprise-grade cloud architecture, security, and performance."
        primaryCta="Start Cloud Journey"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
