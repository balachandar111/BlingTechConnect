// src/pages/solutions/AntiCounterfeiting.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  ShieldCheck,
  QrCode,
  Lock,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/anti-counterfeiting-banner-mobile.png";
import workflowImg from "/assets/Product-Authentication-Anti-Counterfeiting-workflow.png";

let solution = solutions.find(
  (s) => s.path === "/solutions/anti-counterfeiting",
);

if (!solution) {
  // Fallback in case data is not found
  solution = {
    title: "Product Authentication & Anti-Counterfeiting",
    subtitle: "Protect Your Brand, Build Customer Trust",
    description:
      "Combat counterfeits and unauthorized distribution with tamper-evident, encrypted QR codes.",
    icon: "Shield",
    benefits: [
      "Encrypted QR authentication",
      "Unique code mapping for every SKU",
      "Detect duplicate or fraudulent scans",
      "Customer trust signal at point of purchase",
    ],
    useCases: [
      "Premium goods",
      "Beauty & cosmetics",
      "Spare parts & components",
    ],
  };
}

const steps = [
  {
    number: 1,
    title: "Design Uncloneable Labels",
    description:
      "Create photocopy-proof labels with advanced security features impossible to replicate.",
    icon: ShieldCheck,
  },
  {
    number: 2,
    title: "Implement Serialization",
    description:
      "Assign unique encrypted codes to each product for individual tracking and verification.",
    icon: QrCode,
  },
  {
    number: 3,
    title: "Distribute & Track",
    description:
      "Monitor distribution channels and gather real-time authenticity verification data.",
    icon: Lock,
  },
  {
    number: 4,
    title: "Consumer Verification",
    description:
      "Consumers verify instantly via phone camera, WhatsApp, SMS, or web — no app required.",
    icon: Users,
  },
];

export default function AntiCounterfeiting() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Anti-Counterfeit Solution | Product Authentication Platform
        </title>

        <meta
          name="description"
          content="Protect your brand from counterfeit products using our secure anti-counterfeit authentication platform with QR verification and consumer validation."
        />

        <meta
          name="keywords"
          content="anti counterfeit solution, product authentication system, QR verification platform, brand protection technology"
        />
      </Helmet>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-linear-to-b from-indigo-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-indigo-300/25 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-8 sm:px-10 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 bg-white/90 backdrop-blur rounded-full text-indigo-700 text-sm font-semibold uppercase tracking-wider border border-indigo-100 shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                  Brand Protection Solution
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
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-600/25 ring-1 ring-inset ring-white/15 hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Get Protection Now
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#benefits"
                    className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-300"
                    whileHover={{ scale: 1.03 }}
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
                  alt="Anti Counterfeiting Solution"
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
        {/* How It Works */}
        <section
          id="how-it-works"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50"
        >
          <div className="max-w-5xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-4">
                How Our Uncloneable Technology Works
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                A simple 4-step process that delivers unbreakable product
                protection.
              </p>
            </motion.div>

            <div className="space-y-10 md:space-y-16">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.number}
                    className="flex flex-col md:flex-row gap-6 md:gap-10 items-start md:items-center bg-white rounded-2xl p-6 md:p-8 shadow-soft border border-slate-200/80"
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: idx * 0.15 }}
                  >
                    <div className="shrink-0 flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-xl bg-linear-to-br from-indigo-500 to-blue-600 text-white font-bold text-2xl md:text-3xl shadow-md">
                      {step.number}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <Icon
                          className="w-8 h-8 md:w-10 md:h-10 text-indigo-600"
                          strokeWidth={1.5}
                        />
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section
          id="benefits"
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
                Key Benefits
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Why leading brands trust BlingTech for anti-counterfeiting
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {solution.benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-soft border border-slate-200/80 hover:-translate-y-1 hover:shadow-lift hover:border-indigo-200 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-green-600 shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    <span className="text-lg font-medium text-slate-800">
                      {benefit}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
                Typical Use Cases
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {solution.useCases.map((useCase, idx) => (
                <motion.span
                  key={idx}
                  className="px-6 py-3 bg-indigo-50 text-indigo-700 rounded-full text-base font-medium border border-indigo-100 shadow-sm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {useCase}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {solution.qrCompliance && (
          <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
            <div className="max-w-6xl mx-auto">
              <motion.div
                className="text-center mb-14"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
                  {solution.qrCompliance.title}
                </h2>

                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  {solution.qrCompliance.description}
                </p>
              </motion.div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {solution.qrCompliance.features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-start gap-4 bg-slate-50 p-6 rounded-xl border border-slate-100"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
                    <span className="text-lg text-slate-700 font-medium">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Industries */}
              <div className="flex flex-wrap justify-center gap-4">
                {solution.qrCompliance.industries.map((item, idx) => (
                  <motion.span
                    key={idx}
                    className="px-6 py-3 bg-indigo-50 text-indigo-700 rounded-full text-base font-medium border border-indigo-100"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Authentication Workflow */}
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
                Product Authentication Workflow
              </h2>

              <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
                From secure label generation to instant consumer verification,
                our anti-counterfeiting system ensures every product can be
                authenticated in seconds.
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
                alt="Anti Counterfeiting Authentication Workflow"
                className="w-full max-w-6xl rounded-3xl shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/5 object-contain"
              />
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <CTASection
          headline="Ready to Stop Counterfeiting?"
          subtext="Protect your brand, build instant consumer trust, and collect valuable first-party data with uncloneable QR authentication."
          primaryCta="Get a Demo"
          secondaryCta="Book Free Consultation"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
