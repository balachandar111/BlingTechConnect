import { motion } from "framer-motion";
import { useEffect } from "react";
import CTASection from "../components/CTASection";

export default function TrackTrace() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      title: "Serialization",
      description:
        "Assign unique identifiers to each product for comprehensive tracking",
      icon: "🔢",
    },
    {
      title: "Aggregation",
      description:
        "Group serialized products into cases and pallets for batch tracking",
      icon: "📦",
    },
    {
      title: "Distribution Tracking",
      description:
        "Monitor movement from manufacturing through retail channels",
      icon: "🚚",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Real-time visibility into supply chain performance and anomalies",
      icon: "📊",
    },
  ];

  const benefits = [
    "Complete supply chain visibility",
    "Prevent gray market and parallel trade",
    "Reduce logistics costs",
    "Improve inventory management",
    "Enable rapid recalls if needed",
    "Combat supply chain fraud",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Track & Trace
          </motion.h1>
          <motion.p
            className="text-2xl text-gray-600 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            End-to-end supply chain visibility and control
          </motion.p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Supply Chain Visibility
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-4">
              Effective supply chain management requires complete visibility
              from manufacturing to the end consumer. LetsTrack provides
              real-time tracking of products across all distribution channels.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              Detect counterfeits, prevent gray market products, and optimize
              logistics with our integrated tracking platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Key Features
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl p-8 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Benefits
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <svg
                    className="w-6 h-6 text-blue-600 shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-lg text-gray-700 font-semibold">
                    {benefit}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dashboard Visualization */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Analytics Dashboard
          </motion.h2>

          <motion.div
            className="bg-linear-to-br from-blue-100 to-indigo-100 rounded-xl p-12 border-2 border-blue-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg p-6 shadow-lg text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  98.5%
                </div>
                <p className="text-gray-600">On-Time Delivery</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg text-center">
                <div className="text-4xl font-bold text-indigo-600 mb-2">
                  156K
                </div>
                <p className="text-gray-600">Products Tracked</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-lg text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">12</div>
                <p className="text-gray-600">Active Routes</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-gray-700 font-semibold">
                Real-time supply chain analytics
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        headline="Gain Complete Supply Chain Visibility"
        subtext="Track and trace your products from manufacturing to consumer"
        primaryCta="Start Tracking"
        primaryLink="/contact"
      />
    </div>
  );
}
