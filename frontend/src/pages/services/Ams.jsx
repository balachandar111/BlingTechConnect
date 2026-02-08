// src/pages/services/Ams.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Settings,
  MonitorCheck,
  Wrench,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { services } from "../../data/services";

const service = services.find((s) => s.path === "/services/ams");

if (!service) {
  // Fallback if data is missing
  service = {
    title: "Existing Application Management Services (AMS)",
    subtitle: "Keep Your Applications Running Smoothly",
    description:
      "We manage and optimize existing applications to ensure performance, security, and uptime — allowing your team to focus on business growth instead of maintenance.",
    icon: "Settings",
    amsScope: [
      "Application monitoring & support",
      "Bug fixing & enhancements",
      "Performance tuning",
      "Version upgrades & patches",
    ],
  };
}

export default function Ams() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-slate-50 via-gray-50 to-zinc-50">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-slate-700 font-medium border border-slate-100 shadow-sm">
              <Settings className="w-5 h-5" />
              Application Management Service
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
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-slate-700 to-gray-800 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-slate-800 hover:to-gray-900 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Secure Your AMS Support
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#ams-scope"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-slate-700 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                See AMS Scope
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

      {/* AMS Scope */}
      <section
        id="ams-scope"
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
              AMS Scope
            </h2>
            <p className="text-xl text-gray-600">
              Full-spectrum support to keep your applications healthy and
              up-to-date
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {service.amsScope.map((scope, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-slate-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <MonitorCheck className="w-7 h-7 text-slate-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium text-gray-800">
                    {scope}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        headline="Ready to Offload Application Maintenance?"
        subtext="Ensure performance, security, and uptime with proactive monitoring, bug fixes, tuning, and upgrades — so your team can focus on innovation and growth."
        primaryCta="Get AMS Support"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
