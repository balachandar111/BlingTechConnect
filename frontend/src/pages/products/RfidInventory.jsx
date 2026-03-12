// src/pages/products/RfidInventory.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Warehouse,
  PackageSearch,
  Layers,
  Scan,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Database,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { products } from "../../data/products";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/rfid-inventory-management-banner-mobile.png";

const product = products.find((p) => p.path === "/products/rfid-inventory");

if (!product) {
  // Fallback in case data is missing
  product = {
    title: "RFID-Based Inventory Management System",
    subtitle: "Real-Time Inventory Control Without Manual Counting",
    description:
      "Gain accurate, real-time inventory visibility using RFID-enabled tracking integrated with QR and ERP systems. Track stock across warehouses, stores, and transit points with high accuracy.",
    icon: "Warehouse",
    keyCapabilities: [
      "RFID-tagged inventory tracking",
      "Real-time stock movement visibility",
      "Warehouse & store-level analytics",
      "Shrinkage & loss detection",
      "ERP / WMS integration",
    ],
    bestFor: ["Warehouses", "3PLs", "Large manufacturers"],
    businessImpact:
      "Reduced inventory losses, improved planning, faster audits",
  };
}

export default function RfidInventory() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          RFID Inventory Management System | Smart Inventory Tracking
        </title>

        <meta
          name="description"
          content="Track inventory in real time using RFID technology for accurate stock management, warehouse automation, and improved supply chain visibility."
        />

        <meta
          name="keywords"
          content="RFID inventory management, RFID warehouse tracking, smart inventory system, RFID asset tracking"
        />
      </Helmet>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-8 md:py-10 lg:py-12 bg-linear-to-b from-teal-50 to-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white rounded-full text-teal-700 font-medium border border-teal-100 shadow-sm">
                  <Warehouse className="w-5 h-5" />
                  Inventory Management Solution
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-6 text-gray-900">
                  {product.title}
                </h1>

                <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {product.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Gain Real-Time Control
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#capabilities"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-teal-600 text-teal-700 rounded-xl font-semibold bg-white hover:bg-teal-50 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    See Key Capabilities
                  </motion.a>
                </div>
              </motion.div>

              {/* RIGHT IMAGE */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
                className="flex justify-center lg:justify-end"
              >
                <img
                  src={bannerImg}
                  alt="RFID Inventory Management"
                  className="w-full max-w-md lg:max-w-lg max-h-125 object-contain"
                />
              </motion.div>
            </div>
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
              <p className="text-xl text-gray-600">
                Precision inventory control powered by RFID + QR
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {product.keyCapabilities.map((cap, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    {idx === 0 && (
                      <Layers className="w-7 h-7 text-teal-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 1 && (
                      <PackageSearch className="w-7 h-7 text-teal-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 2 && (
                      <BarChart3 className="w-7 h-7 text-teal-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 3 && (
                      <AlertTriangle className="w-7 h-7 text-teal-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 4 && (
                      <Database className="w-7 h-7 text-teal-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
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
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Best For
              </h3>
              <div className="flex flex-wrap gap-4">
                {product.bestFor.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-5 py-2.5 bg-teal-50 text-teal-700 rounded-full text-base font-medium border border-teal-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <CTASection
          headline="Ready for Zero-Error Inventory Control?"
          subtext="Achieve real-time stock accuracy, eliminate manual counting, detect losses instantly, and integrate seamlessly with your ERP/WMS."
          primaryCta="Get RFID Solution Demo"
          secondaryCta="Book Free Consultation"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
