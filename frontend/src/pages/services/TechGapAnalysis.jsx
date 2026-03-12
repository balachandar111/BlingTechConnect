// src/pages/services/TechGapAnalysis.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Search,
  AlertTriangle,
  FileText,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { services } from "../../data/services";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/Technology-Gap-Analysis-mobile.png";

const service = services.find((s) => s.path === "/services/tech-gap-analysis");

if (!service) {
  // Fallback if data is missing
  service = {
    title: "Technology Gap Analysis",
    subtitle: "Identify What’s Missing. Fix What’s Slowing You Down.",
    description:
      "Our Tech Gap Analysis evaluates your existing systems, processes, and tools to identify inefficiencies and improvement opportunities.",
    icon: "Search",
    outcome: [
      "Clear gap report",
      "Cost vs value analysis",
      "Technology upgrade roadmap",
    ],
  };
}

export default function TechGapAnalysis() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Technology Gap Analysis | Business Technology Consulting</title>

        <meta
          name="description"
          content="Identify technology gaps in your organization and implement the right digital solutions to improve efficiency and growth."
        />

        <meta
          name="keywords"
          content="technology gap analysis, IT consulting services, business technology consulting"
        />
      </Helmet>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-8 md:py-10 lg:py-12 bg-linear-to-b from-blue-50 to-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white rounded-full text-blue-700 font-medium border border-blue-100 shadow-sm">
                  <Search className="w-5 h-5" />
                  Diagnostic Service
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-6 text-gray-900">
                  {service.title}
                </h1>

                <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {service.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Schedule Your Gap Analysis
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#outcome"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-blue-600 text-blue-700 rounded-xl font-semibold bg-white hover:bg-blue-50 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    See Expected Outcomes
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
                  alt="Technology Gap Analysis"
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
              {service.description}
            </motion.p>
          </div>
        </section>

        {/* Outcome / Results */}
        <section
          id="outcome"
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
                Expected Outcomes
              </h2>
              <p className="text-xl text-gray-600">
                What your business gains from a thorough Tech Gap Analysis
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {service.outcome.map((outcome, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-green-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <span className="text-lg font-medium text-gray-800">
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
          headline="Ready to Identify Your Tech Gaps?"
          subtext="Get a clear report, cost-value analysis, and actionable upgrade roadmap to eliminate inefficiencies and accelerate growth."
          primaryCta="Schedule Analysis"
          secondaryCta="Contact Us"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
