// src/pages/solutions/SocialIntelligence.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Users,
  TrendingUp,
  MessageSquare,
  Star,
  BarChart3,
  ArrowRight,
  Globe,
  Heart,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/social-intelligence.png";
import workflowImg from "/assets/Retail-Push-Distributor-Intelligence-workflow.png";

let solution = solutions.find(
  (s) => s.path === "/solutions/social-intelligence",
);

if (!solution) {
  // Fallback if data is missing
  solution = {
    title: "Social Intelligence",
    subtitle: "Connect & Understand Your Social Presence",
    description:
      "Unify insights from Google Business, Instagram, Facebook, LinkedIn, and more. Track mentions, sentiment, engagement, and competitor activity in one powerful dashboard.",
    icon: "Users",
    capabilities: [
      "Multi-platform social dashboard",
      "Sentiment & review analysis",
      "Engagement & growth tracking",
      "Competitor benchmarking",
    ],
  };
}

export default function SocialIntelligence() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Social Intelligence Solution | Unified Social Media Analytics
        </title>

        <meta
          name="description"
          content="Connect Google Business, Instagram, Facebook, LinkedIn & more. Get unified social intelligence, sentiment analysis, and competitive insights for your brand."
        />

        <meta
          name="keywords"
          content="social intelligence, social media analytics, google business insights, instagram analytics, facebook analytics, brand monitoring"
        />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-linear-to-b from-violet-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-violet-300/25 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 bg-white/90 backdrop-blur rounded-full text-violet-700 text-sm font-semibold uppercase tracking-wider border border-violet-100 shadow-sm">
                  <Users className="w-5 h-5" />
                  Social Intelligence Solution
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-slate-900">
                  {solution.title}
                </h1>

                <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {solution.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-linear-to-r from-violet-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-violet-600/25 ring-1 ring-inset ring-white/15 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Connect Your Social Channels
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#capabilities"
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    See Capabilities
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
                  alt="Social Intelligence Platform"
                  className="w-full max-w-md lg:max-w-lg max-h-125 object-contain rounded-3xl bg-white/70 p-5 ring-1 ring-slate-900/5 shadow-2xl shadow-indigo-900/10"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Description */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-5xl mx-auto">
            <motion.p
              className="text-xl md:text-2xl leading-relaxed text-slate-700 text-center max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {solution.detailedDescription ||
                "Seamlessly connect your business profiles across Google Business, Instagram, Facebook, LinkedIn, YouTube, and more. Get real-time insights into customer sentiment, brand perception, engagement trends, and competitive positioning."}
            </motion.p>
          </div>
        </section>

        {/* Capabilities */}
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
                Core Capabilities
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                All your social signals in one intelligent platform
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {solution.capabilities.map((cap, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-7 shadow-soft border border-slate-200/80 hover:-translate-y-1 hover:shadow-lift hover:border-violet-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    {idx === 0 && (
                      <BarChart3 className="w-7 h-7 text-violet-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 1 && (
                      <MessageSquare className="w-7 h-7 text-violet-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 2 && (
                      <TrendingUp className="w-7 h-7 text-violet-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 3 && (
                      <Star className="w-7 h-7 text-violet-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    <span className="text-lg font-medium text-slate-800">
                      {cap}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Ideal For */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
                Ideal For
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Businesses looking to master their digital reputation
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {[
                "Retail & D2C Brands",
                "Restaurants & Cafes",
                "Service Businesses",
                "Real Estate Agencies",
                "Healthcare Providers",
                "E-commerce Stores",
              ].map((item, idx) => (
                <motion.span
                  key={idx}
                  className="px-6 py-3 bg-violet-50 text-violet-700 rounded-full text-base font-medium border border-violet-100 shadow-sm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* Social Intelligence Workflow */}
        {/* <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-4">
                Social Intelligence Workflow
              </h2>

              <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
                Connect your social accounts once and get unified insights,
                automated reports, sentiment tracking, and smart alerts.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <img
                src={workflowImg}
                alt="Social Intelligence Workflow"
                className="w-full max-w-6xl rounded-3xl shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/5 object-contain"
              />
            </motion.div>
          </div>
        </section> */}

        {/* Final CTA */}
        <CTASection
          headline="Ready to Master Your Social Presence?"
          subtext="Connect Google Business, Instagram, Facebook & more. Get deep insights, sentiment analysis, and growth intelligence in one place."
          primaryCta="Connect Social Channels"
          secondaryCta="Book Free Demo"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
