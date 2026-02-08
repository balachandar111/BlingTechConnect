// src/pages/products/DealerOrderManagement.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  ShoppingCart,
  Package,
  ClipboardList,
  Truck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { products } from "../../data/products";

const product = products.find(
  (p) => p.path === "/products/dealer-order-management",
);

if (!product) {
  product = {
    title: "Dealer & Distributor Order Management System",
    subtitle: "Simplify Orders. Improve Visibility. Accelerate Fulfilment.",
    description:
      "QR-enabled system for distributors, retailers, and dealers to place orders digitally via scan or secure portal. Brands get real-time demand, stock movement, and order status visibility — no manual follow-ups.",
    icon: "ShoppingCart",
    keyCapabilities: [
      "QR-based or mobile-based order placement",
      "Dealer & distributor dashboards",
      "Real-time order tracking",
      "Credit limit & approval workflows",
      "Seamless ERP / SAP integration",
    ],
    bestFor: ["FMCG", "Manufacturing", "Distribution-led brands"],
    businessImpact:
      "Faster order cycles, reduced errors, improved dealer satisfaction",
  };
}

export default function DealerOrderManagement() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-blue-50 via-indigo-50 to-cyan-50">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-cyan-700 font-medium border border-cyan-100 shadow-sm">
              <ShoppingCart className="w-5 h-5" />
              Order Management Solution
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              {product.title}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-10">
              {product.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-cyan-700 hover:to-blue-700 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-cyan-600 text-cyan-700 rounded-xl font-semibold hover:bg-cyan-50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Capabilities
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.p
            className="text-xl md:text-2xl leading-relaxed text-gray-700 text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {product.detailedDescription}
          </motion.p>
        </div>
      </section>

      {/* Key Capabilities */}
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
              Key Capabilities
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {product.keyCapabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-cyan-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <ClipboardList className="w-7 h-7 text-cyan-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium text-gray-800">
                    {cap}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Impact & Best For */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Impact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Business Impact
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed">
              {product.businessImpact}
            </p>
          </motion.div>

          {/* Best For */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Best For</h3>
            <div className="flex flex-wrap gap-4">
              {product.bestFor.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-5 py-2.5 bg-cyan-50 text-cyan-700 rounded-full text-base font-medium border border-cyan-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Ready to Simplify Dealer Orders?"
        subtext="Accelerate fulfilment, reduce errors, and give your distributors real-time visibility with QR-powered order management."
        primaryCta="Request Demo"
        secondaryCta="Contact Us"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
