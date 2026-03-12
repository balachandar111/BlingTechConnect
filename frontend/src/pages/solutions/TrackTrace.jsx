// src/pages/solutions/TrackTrace.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  PackageCheck,
  Truck,
  AlertTriangle,
  FileText,
  Database,
  BarChart3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/end-to-end-traceability.png";
// import workflowImg from "/assets/Track-Trace-workflow.png";

import workflowImg from "/assets/Track_trace_workflow_2.png";

const solution = solutions.find((s) => s.path === "/solutions/track-trace");

if (!solution) {
  // Fallback if data not found
  solution = {
    title: "Track & Trace Platform",
    subtitle: "Real-Time Supply Chain Visibility",
    description:
      "Stay ahead of operational risks and compliance mandates with our QR/RFID-enabled Track & Trace solution. Monitor product movement from production floor to retailer shelf. Gain transparent visibility into logistics events, distribution paths, and delivery confirmations — all in one centralized dashboard.",
    icon: "PackageCheck",
    benefits: [
      "Live product location & scan data",
      "Diversion alerts & anomaly detection",
      "Regulatory compliance reporting",
      "API integrations with 3PL, ERP & logistics partners",
    ],
    idealFor: ["FMCG", "Pharmaceuticals", "Beverages", "Electronics"],
  };
}

export default function TrackTrace() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Track & Trace Solution | Product Supply Chain Visibility</title>

        <meta
          name="description"
          content="Track products across the entire supply chain using secure track and trace technology for improved transparency and operational control."
        />

        <meta
          name="keywords"
          content="track and trace system, supply chain tracking solution, product traceability software, supply chain visibility"
        />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-8 md:py-10 lg:py-12 bg-linear-to-b from-indigo-50 to-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white rounded-full text-indigo-700 font-medium border border-indigo-100 shadow-sm">
                  <PackageCheck className="w-5 h-5" />
                  Supply Chain Solution
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-6 text-gray-900">
                  {solution.title}
                </h1>

                <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {solution.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Start Tracking Now
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#benefits"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-indigo-600 text-indigo-700 rounded-xl font-semibold bg-white hover:bg-indigo-50 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    See Key Benefits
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
                  alt="Track and Trace Platform"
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
              {solution.detailedDescription}
            </motion.p>
          </div>
        </section>

        {/* Key Benefits */}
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
                Why supply chain leaders choose our Track & Trace Platform
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {solution.benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    {idx === 0 && (
                      <Truck className="w-7 h-7 text-indigo-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 1 && (
                      <AlertTriangle className="w-7 h-7 text-indigo-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 2 && (
                      <FileText className="w-7 h-7 text-indigo-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 3 && (
                      <Database className="w-7 h-7 text-indigo-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    <span className="text-lg font-medium text-gray-800">
                      {benefit}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Ideal For */}
        <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
                Ideal For
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {solution.idealFor.map((sector, idx) => (
                <motion.span
                  key={idx}
                  className="px-6 py-3 bg-indigo-50 text-indigo-700 rounded-full text-base font-medium border border-indigo-100 shadow-sm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {sector}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* Track & Trace Workflow */}
        <section className="py-20 px-5 sm:px-8 lg:px-12 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
              className="text-center mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                How Track & Trace Works
              </h2>

              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Monitor every product movement from production to final
                delivery. Our QR-enabled system captures logistics events and
                provides real-time supply chain visibility.
              </p>
            </motion.div>

            {/* Workflow Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <img
                src={workflowImg}
                alt="Track and Trace Workflow"
                className="w-full max-w-6xl rounded-2xl shadow-lg object-contain"
              />
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <CTASection
          headline="Ready for Full Supply Chain Visibility?"
          subtext="Monitor every movement, detect risks instantly, and stay compliant with real-time track & trace."
          primaryCta="Get Started"
          secondaryCta="Book Free Consultation"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
