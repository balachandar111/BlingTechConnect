import { motion } from "framer-motion";
import { useEffect } from "react";
import { Lightbulb, ArrowRight } from "lucide-react";
import SolutionCard from "../components/SolutionCard";
import CTASection from "../components/CTASection";
import { solutions } from "../data/solutions";

export default function Solutions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-130 md:h-[90vh] lg:h-[95vh] overflow-hidden bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-indigo-200/20 via-purple-200/15 to-pink-150/10 z-0" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 h-full flex items-center py-10 md:py-14 lg:py-18">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="w-full text-center md:text-left"
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/80 backdrop-blur-md rounded-full text-indigo-700 font-medium border border-indigo-100/80 shadow-sm">
              <Lightbulb className="w-5 h-5" />
              Business Solutions
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-gray-900 drop-shadow-lg">
              Our Business <br /> Solutions
            </h1>

            <p className="text-xl md:text-2xl text-gray-800 max-w-4xl mx-auto md:mx-0 leading-relaxed mb-10 drop-shadow-md font-medium">
              End-to-end solutions for brand protection, supply chain
              visibility, and customer engagement
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Discover Solutions
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#solutions"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-indigo-600 text-indigo-700 rounded-xl font-semibold bg-white/80 backdrop-blur-sm hover:bg-indigo-50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                View All Solutions
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {solutions.map((solution) => (
              <motion.div key={solution.id} variants={itemVariants}>
                <SolutionCard {...solution} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Our Solutions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why Choose Our Solutions
          </motion.h2>

          <motion.div
            className="bg-white rounded-xl p-12 shadow-lg border border-gray-200"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🛡️</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Protect Your Brand
                </h3>
                <p className="text-gray-600">
                  Combat counterfeits and unauthorized distribution
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Track Every Product
                </h3>
                <p className="text-gray-600">
                  End-to-end supply chain visibility
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💬</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Engage Customers
                </h3>
                <p className="text-gray-600">
                  Build loyalty and repeat purchases
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Common Industries */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Industries We Serve
          </motion.h2>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {[
              "FMCG",
              "Pharmaceuticals",
              "Beauty & Cosmetics",
              "Electronics",
              "Beverages",
              "Spare Parts",
              "Premium Goods",
              "Retail",
            ].map((industry, idx) => (
              <motion.div
                key={idx}
                className="bg-indigo-50 border border-indigo-100 rounded-lg p-6 text-center hover:shadow-md transition-all"
                whileHover={{ y: -5 }}
              >
                <p className="font-semibold text-gray-900">{industry}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        headline="Ready to Protect Your Brand & Engage Customers?"
        subheading="Let's discuss which solution fits your business best."
        ctaText="Schedule a Demo"
        ctaLink="/contact"
      />
    </div>
  );
}
