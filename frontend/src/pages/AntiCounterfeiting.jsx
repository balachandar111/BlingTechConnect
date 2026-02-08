import { motion } from "framer-motion";
import { useEffect } from "react";
import CTASection from "../components/CTASection";

export default function AntiCounterfeiting() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const steps = [
    {
      number: 1,
      title: "Design Uncloneable Labels",
      description:
        "Create photocopy-proof labels with advanced security features impossible to replicate",
    },
    {
      number: 2,
      title: "Implement Serialization",
      description:
        "Assign unique codes to each product for individual tracking and verification",
    },
    {
      number: 3,
      title: "Distribute & Track",
      description:
        "Monitor distribution and gather real-time authenticity verification data",
    },
    {
      number: 4,
      title: "Consumer Verification",
      description: "Consumers verify instantly via app, web, SMS, or WhatsApp",
    },
  ];

  const benefits = [
    "Eliminate counterfeiting losses",
    "Build consumer trust and brand loyalty",
    "Real-time brand protection monitoring",
    "Engage consumers with every verification",
    "Gather valuable consumer insights",
    "Prevent supply chain fraud",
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
            Uncloneable Technology
          </motion.h1>
          <motion.p
            className="text-2xl text-gray-600 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Combat counterfeiting with photocopy-proof labels and advanced
            security features
          </motion.p>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              The Problem
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-4">
              Counterfeiting costs the global economy over $4 trillion annually.
              Fake products damage brand reputation, harm consumers, and reduce
              legitimate sales. Traditional security features are easily
              replicated, making protection ineffective.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              BlingTech's uncloneable technology makes counterfeiting
              economically unviable, protecting your brand and customers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            How It Works
          </motion.h2>

          <div className="space-y-8">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                className="bg-white rounded-xl p-8 shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex gap-6">
                  <div className="shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-lg">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
            Key Benefits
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

      {/* Visual Placeholder */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Label Technology
          </motion.h2>

          <motion.div
            className="bg-linear-to-br from-blue-100 to-indigo-100 rounded-xl h-64 flex items-center justify-center border-2 border-blue-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center">
              <div className="text-6xl mb-4">🏷️</div>
              <p className="text-2xl font-bold text-blue-900">
                Uncloneable Label Technology
              </p>
              <p className="text-blue-700 mt-2">
                Advanced security features visualization
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        headline="Protect Your Brand from Counterfeiting"
        subtext="Implement uncloneable technology and start protecting your products today"
        primaryCta="Get Started"
        primaryLink="/contact"
      />
    </div>
  );
}
