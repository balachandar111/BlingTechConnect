// src/pages/solutions/AntiCounterfeiting.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  ShieldCheck,
  QrCode,
  Lock,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";

const solution = solutions.find(
  (s) => s.path === "/solutions/anti-counterfeiting",
);

if (!solution) {
  // Fallback in case data is not found
  solution = {
    title: "Product Authentication & Anti-Counterfeiting",
    subtitle: "Protect Your Brand, Build Customer Trust",
    description:
      "Combat counterfeits and unauthorized distribution with tamper-evident, encrypted QR codes.",
    icon: "Shield",
    benefits: [
      "Encrypted QR authentication",
      "Unique code mapping for every SKU",
      "Detect duplicate or fraudulent scans",
      "Customer trust signal at point of purchase",
    ],
    useCases: [
      "Premium goods",
      "Beauty & cosmetics",
      "Spare parts & components",
    ],
  };
}

const steps = [
  {
    number: 1,
    title: "Design Uncloneable Labels",
    description:
      "Create photocopy-proof labels with advanced security features impossible to replicate.",
    icon: ShieldCheck,
  },
  {
    number: 2,
    title: "Implement Serialization",
    description:
      "Assign unique encrypted codes to each product for individual tracking and verification.",
    icon: QrCode,
  },
  {
    number: 3,
    title: "Distribute & Track",
    description:
      "Monitor distribution channels and gather real-time authenticity verification data.",
    icon: Lock,
  },
  {
    number: 4,
    title: "Consumer Verification",
    description:
      "Consumers verify instantly via phone camera, WhatsApp, SMS, or web — no app required.",
    icon: Users,
  },
];

export default function AntiCounterfeiting() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-indigo-700 font-medium border border-indigo-100 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
              Brand Protection Solution
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              {solution.title}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-10">
              {solution.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-blue-700 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Protection Now
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#benefits"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-indigo-600 text-indigo-700 rounded-xl font-semibold hover:bg-indigo-50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                See Key Benefits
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
            {solution.detailedDescription}
          </motion.p>
        </div>
      </section>
      {/* How It Works */}
      <section
        id="how-it-works"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How Our Uncloneable Technology Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A simple 4-step process that delivers unbreakable product
              protection.
            </p>
          </motion.div>

          <div className="space-y-10 md:space-y-16">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  className="flex flex-col md:flex-row gap-6 md:gap-10 items-start md:items-center bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100"
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.15 }}
                >
                  <div className="shrink-0 flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-xl bg-linear-to-br from-indigo-500 to-blue-600 text-white font-bold text-2xl md:text-3xl shadow-md">
                    {step.number}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <Icon
                        className="w-8 h-8 md:w-10 md:h-10 text-indigo-600"
                        strokeWidth={1.5}
                      />
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section
        id="benefits"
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
              Key Benefits
            </h2>
            <p className="text-xl text-gray-600">
              Why leading brands trust BlingTech for anti-counterfeiting
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {solution.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-green-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium text-gray-800">
                    {benefit}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
              Typical Use Cases
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {solution.useCases.map((useCase, idx) => (
              <motion.span
                key={idx}
                className="px-6 py-3 bg-indigo-50 text-indigo-700 rounded-full text-base font-medium border border-indigo-100 shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {useCase}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        headline="Ready to Stop Counterfeiting?"
        subtext="Protect your brand, build instant consumer trust, and collect valuable first-party data with uncloneable QR authentication."
        primaryCta="Get a Demo"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
