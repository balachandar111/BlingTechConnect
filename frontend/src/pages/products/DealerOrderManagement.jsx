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
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/dealer-order-management-banner-mobile.png";

let product = products.find(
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
    <>
      <Helmet>
        <title>
          Dealer Management System | Distributor & Dealer Automation
        </title>

        <meta
          name="description"
          content="Manage distributors, dealers, orders, inventory, and sales operations using our advanced dealer management system."
        />

        <meta
          name="keywords"
          content="dealer management system, distributor management software, dealer order management platform"
        />
      </Helmet>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-linear-to-b from-cyan-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-cyan-300/25 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 bg-white/90 backdrop-blur rounded-full text-cyan-700 text-sm font-semibold uppercase tracking-wider border border-cyan-100 shadow-sm">
                  <ShoppingCart className="w-5 h-5" />
                  Order Management Solution
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-slate-900">
                  {product.title}
                </h1>

                <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {product.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-linear-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-cyan-600/25 ring-1 ring-inset ring-white/15 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Get Started Today
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#capabilities"
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700 transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Explore Capabilities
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
                  alt="Dealer Order Management"
                  className="w-full max-w-md lg:max-w-lg max-h-125 object-contain rounded-3xl bg-white/70 p-5 ring-1 ring-slate-900/5 shadow-2xl shadow-indigo-900/10"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-5xl mx-auto">
            <motion.p
              className="text-xl md:text-2xl leading-relaxed text-slate-700 text-center max-w-4xl mx-auto"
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
          className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-slate-50 to-white"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
                Key Capabilities
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {product.keyCapabilities.map((cap, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-7 shadow-soft border border-slate-200/80 hover:-translate-y-1 hover:shadow-lift hover:border-cyan-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <ClipboardList className="w-7 h-7 text-cyan-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <span className="text-lg font-medium text-slate-800">
                      {cap}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Business Impact & Best For */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            {/* Impact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-slate-900 mb-6">
                Business Impact
              </h3>
              <p className="text-xl text-slate-700 leading-relaxed">
                {product.businessImpact}
              </p>
            </motion.div>

            {/* Best For */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-slate-900 mb-6">
                Best For
              </h3>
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
    </>
  );
}
