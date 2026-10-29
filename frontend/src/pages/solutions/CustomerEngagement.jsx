// src/pages/solutions/CustomerEngagement.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  HeartHandshake,
  Gift,
  MessageSquare,
  Zap,
  TrendingUp,
  Users,
  BarChart3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/engage-and-reward-customers.png";
import workflowImg from "/assets/Customer-Engagement-Loyalty-Engine-workflow.png";

let solution = solutions.find(
  (s) => s.path === "/solutions/customer-engagement",
);

if (!solution) {
  // Fallback in case data is missing
  solution = {
    title: "Customer Engagement & Loyalty Engine",
    subtitle: "Turn Scans into Repeat Sales",
    description:
      "Convert one-time buyers into lifetime customers with targeted campaigns delivered via QR scan triggers, WhatsApp & SMS workflows.",
    icon: "HeartHandshake",
    benefits: [
      "Dynamic campaign automation",
      "WhatsApp & SMS integration",
      "Loyalty tiers & reward triggers",
      "Feedback and review rewards",
      "Re-order and restock notifications",
    ],
    outcome: [
      "Increased repeat purchase frequency",
      "Better brand affinity",
      "Deeper customer lifecycle insights",
    ],
  };
}

export default function CustomerEngagement() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Customer Engagement Platform | Interactive Brand Experiences
        </title>

        <meta
          name="description"
          content="Enhance customer interaction with gamified engagement platforms including scratch & win, rewards, loyalty programs, and promotional campaigns."
        />

        <meta
          name="keywords"
          content="customer engagement platform, reward campaigns, scratch and win system, brand engagement solutions"
        />
      </Helmet>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-linear-to-b from-purple-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-purple-300/25 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 bg-white/90 backdrop-blur rounded-full text-purple-700 text-sm font-semibold uppercase tracking-wider border border-purple-100 shadow-sm">
                  <HeartHandshake className="w-5 h-5" />
                  Loyalty & Engagement Solution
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
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-purple-600/25 ring-1 ring-inset ring-white/15 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Start Engaging Customers
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#features"
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-purple-300 hover:bg-purple-50 hover:text-purple-700 transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Explore Features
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
                  alt="Customer Engagement Loyalty Engine"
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
              {solution.detailedDescription}
            </motion.p>
          </div>
        </section>

        {/* Powerful Engagement Features */}
        <section
          id="features"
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
                Powerful Engagement Features
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Turn every scan into a loyalty-building moment
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {solution.benefits.map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-7 shadow-soft border border-slate-200/80 hover:-translate-y-1 hover:shadow-lift hover:border-purple-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    {idx === 0 && (
                      <Zap className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 1 && (
                      <MessageSquare className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 2 && (
                      <Gift className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 3 && (
                      <Users className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 4 && (
                      <TrendingUp className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    <span className="text-lg font-medium text-slate-800">
                      {feature}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes / Insights */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
                Measurable Business Outcomes
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                What brands achieve with intelligent engagement
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {solution.outcome.map((outcome, idx) => (
                <motion.div
                  key={idx}
                  className="bg-linear-to-br from-purple-50 to-indigo-50 rounded-2xl p-7 border border-purple-100 shadow-sm hover:shadow-lift hover:-translate-y-1 hover:border-purple-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <BarChart3 className="w-7 h-7 text-purple-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <span className="text-lg font-semibold text-slate-800">
                      {outcome}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
              className="text-center mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-4">
                How Customer Engagement Works
              </h2>

              <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
                From QR scan to loyalty reward — see how our engagement engine
                converts product interactions into long-term customer
                relationships.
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
                alt="Customer Engagement Workflow"
                className="w-full max-w-6xl rounded-3xl shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/5 object-contain"
              />
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <CTASection
          headline="Ready to Turn Scans into Loyal Customers?"
          subtext="Launch powerful QR-triggered campaigns, reward engagement, and unlock deeper customer insights today."
          primaryCta="Start Building Loyalty"
          secondaryCta="Book Free Consultation"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
