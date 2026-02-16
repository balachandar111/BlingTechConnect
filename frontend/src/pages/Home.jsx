import { motion } from "framer-motion";
import { useEffect } from "react";
import HeroSection from "../components/HeroSection";
import SolutionCard from "../components/SolutionCard";
import ProductCard from "../components/ProductCard";
import IndustryCard from "../components/IndustryCard";
import CTASection from "../components/CTASection";
import VerificationWidget from "../components/VerificationWidget";
import { solutions } from "../data/solutions";
import { products } from "../data/products";
import { industries } from "../data/industries";
import HeroCarousel from "../components/HeroCarousel";
import HeroRevolutionSection from "../components/HeroRevolutionSection";
import AboutUsSection from "../components/AboutUsSection";

const features = [
  {
    title: "Secure & Scalable QR Technology",
    desc: "Unique, encrypted, single-use & dynamic QR codes that prevent cloning.",
    icon: "Shield",
  },
  {
    title: "Unified Data Platform",
    desc: "Centralized scan events, customer actions & analytics for optimization.",
    icon: "Database",
  },
  {
    title: "Multi-Channel Engagement",
    desc: "WhatsApp, SMS, web/app — no extra downloads needed.",
    icon: "MessageSquare",
  },
  {
    title: "Automation & AI-ready Rules",
    desc: "Adaptive logic for rewards, notifications & campaigns.",
    icon: "Bot",
  },
];

const howItWorks = [
  {
    step: 1,
    title: "Tag Your Products",
    desc: "Assign unique QR to every product/batch/box.",
    icon: "Tag",
  },
  {
    step: 2,
    title: "Track Scans & Movements",
    desc: "Capture events across channels — store, warehouse, customer.",
    icon: "ScanLine",
  },
  {
    step: 3,
    title: "Launch Engagement Campaigns",
    desc: "Send restock, rewards, referrals via WhatsApp/SMS.",
    icon: "Megaphone",
  },
  {
    step: 4,
    title: "Convert Better & Re-Order Faster",
    desc: "Optimize offers, reduce churn, grow repeat revenue.",
    icon: "TrendingUp",
  },
];

const whyChoose = [
  "Actionable insights vs just data — understanding customer behavior",
  "Performance-backed loyalty mechanics — cashback & scratch campaigns that increase repeat buys",
  "Flexible integration — works with 3PL, SAP/ERP, payment systems, retail networks",
  "Privacy & compliance first — brand-owned customer data",
  "Modular scale at your pace — deploy only what you need today",
];

const caseStudies = [
  {
    title: "Tea Brand & Restock Campaign",
    stats: [
      "20% uplift in repeat orders within 30 days",
      "35% scan participation rate",
      "45% conversion on WhatsApp restock alerts",
    ],
  },
  {
    title: "Regional FMCG + Scratch Rewards",
    stats: [
      "18% incremental purchase lift from scratch coupons",
      "12% new customer acquisition via referrals",
    ],
  },
];

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* <HeroSection /> */}

      <HeroCarousel />

      <HeroRevolutionSection />

      {/* About Us Section */}
      {/* <section className="py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            About Bling Tech Connect
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            At Bling Tech Connect, we empower brands with a powerful ecosystem
            that blends smart product traceability, authenticity verification,
            and customer retention tools — all through innovative QR-based
            solutions. From dynamic track & trace systems to reward-driven
            customer engagement, we enable brands to unlock deeper insights,
            stronger loyalty, and measurable sales growth.
            <br />
            <br />
            <span className="font-semibold italic">
              We believe every product has a story — and customers should be a
              part of it.
            </span>
          </motion.p>
        </div>
      </section> */}

      <AboutUsSection />

      {/* Solutions – Updated headline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Our Core Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Secure your supply chain, protect authenticity, engage customers,
              and gain retail intelligence — all powered by advanced QR-based
              product intelligence.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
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

      {/* Verification Widget – Keep as trust builder */}
      {/* <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Instant Product Verification
            </h2>
            <p className="text-xl text-gray-600">
              Let customers scan and verify authenticity in seconds — build
              trust at the point of purchase.
            </p>
          </motion.div>
          <VerificationWidget />
        </div>
      </section> */}

      {/* Features That Set Us Apart */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-gray-600">
              Purpose-built for brands serious about protection, insights, and
              loyalty.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                {/* Add Lucide icon here in real FeatureCard */}
                <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                <p className="text-gray-600">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products – Updated */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Our Product Suite
            </h2>
            <p className="text-xl text-gray-600">
              From QR-powered loyalty to AI automation and RFID tracking —
              modular tools for growth.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 max-w-6xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard {...product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple 4-step process to transform your products into intelligent
              assets.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {howItWorks.map((step) => (
              <motion.div
                key={step.step}
                variants={itemVariants}
                className="text-center bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:scale-105 transition-transform"
              >
                {/* Icon + number */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Who We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empowering brands across high-value sectors with QR-based
              traceability, anti-counterfeiting, and customer engagement
              solutions.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {industries.map((industry) => (
              <motion.div key={industry.id} variants={itemVariants}>
                <IndustryCard {...industry} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Why Brands Choose Bling Tech Connect
            </h2>
          </motion.div>
          <motion.ul
            className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {whyChoose.map((point, idx) => (
              <motion.li
                key={idx}
                variants={itemVariants}
                className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-sm"
              >
                <span className="text-green-500 text-2xl">✓</span>
                <span>{point}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
            <p className="text-xl text-gray-600">
              Real impact from real brands
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {caseStudies.map((cs, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-linear-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg border border-blue-100"
              >
                <h3 className="text-2xl font-bold mb-6 text-gray-900">
                  {cs.title}
                </h3>
                <ul className="space-y-3">
                  {cs.stats.map((stat, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <span className="text-green-600 font-bold">•</span> {stat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA – Updated */}
      <CTASection
        headline="Ready to Revolutionize Your Brand’s Trust, Traceability & Loyalty?"
        subtext="Secure supply chains, engage customers directly via QR, and unlock measurable growth with our QR-based intelligence platform."
        primaryCta="Get a Demo"
        secondaryCta="Book Free Consultation"
        primaryLink="/contact"
        secondaryLink="/contact"
      />
    </div>
  );
}
