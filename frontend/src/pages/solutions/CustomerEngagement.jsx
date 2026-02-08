// src/pages/solutions/CustomerEngagement.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  HeartHandshake,
  Gift,
  MessageSquare,
  Zap,
  TrendingUp,
  Users,
  BarChart3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";

const solution = solutions.find(
  (s) => s.path === "/solutions/customer-engagement",
);

if (!solution) {
  // Fallback in case data is missing
  solution = {
    title: "Customer Engagement & Loyalty Engine",
    subtitle: "Turn Scans into Repeat Sales",
    description:
      "Convert one-time buyers into lifetime customers with targeted campaigns delivered via QR scan triggers, WhatsApp & SMS workflows.",
    icon: "HeartHandshake",
    benefits: [
      "Dynamic campaign automation",
      "WhatsApp & SMS integration",
      "Loyalty tiers & reward triggers",
      "Feedback and review rewards",
      "Re-order and restock notifications",
    ],
    outcome: [
      "Increased repeat purchase frequency",
      "Better brand affinity",
      "Deeper customer lifecycle insights",
    ],
  };
}

export default function CustomerEngagement() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-purple-50 via-pink-50 to-indigo-50">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-purple-700 font-medium border border-purple-100 shadow-sm">
              <HeartHandshake className="w-5 h-5" />
              Loyalty & Engagement Solution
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
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-indigo-700 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Engaging Customers
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#features"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-purple-600 text-purple-700 rounded-xl font-semibold hover:bg-purple-50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Features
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

      {/* Powerful Engagement Features */}
      <section
        id="features"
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
              Powerful Engagement Features
            </h2>
            <p className="text-xl text-gray-600">
              Turn every scan into a loyalty-building moment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {solution.benefits.map((feature, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-purple-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  {idx === 0 && (
                    <Zap className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 1 && (
                    <MessageSquare className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 2 && (
                    <Gift className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 3 && (
                    <Users className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  {idx === 4 && (
                    <TrendingUp className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  )}
                  <span className="text-lg font-medium text-gray-800">
                    {feature}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes / Insights */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
              Measurable Business Outcomes
            </h2>
            <p className="text-xl text-gray-600">
              What brands achieve with intelligent engagement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {solution.outcome.map((outcome, idx) => (
              <motion.div
                key={idx}
                className="bg-linear-to-br from-purple-50 to-indigo-50 rounded-2xl p-7 border border-purple-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <BarChart3 className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-semibold text-gray-800">
                    {outcome}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        headline="Ready to Turn Scans into Loyal Customers?"
        subtext="Launch powerful QR-triggered campaigns, reward engagement, and unlock deeper customer insights today."
        primaryCta="Start Building Loyalty"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
