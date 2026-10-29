// src/pages/solutions/DigitalWarranty.jsx

import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  ClipboardCheck,
  QrCode,
  ShieldCheck,
  Bell,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import CTASection from "../../components/CTASection";
import { solutions } from "../../data/solutions";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/warrenty.png";
import workflowImg from "/assets/Digital-Warranty-Workflow.png";

const solution = solutions.find(
  (s) => s.path === "/solutions/digital-warranty",
);

const steps = [
  {
    number: 1,
    title: "Scan Product QR Code",
    description:
      "Customers scan the QR code on the product or packaging to begin the warranty registration process instantly.",
    icon: QrCode,
  },
  {
    number: 2,
    title: "Instant Warranty Activation",
    description:
      "Customers enter minimal details and activate their warranty digitally in seconds.",
    icon: ClipboardCheck,
  },
  {
    number: 3,
    title: "Secure Ownership Record",
    description:
      "The system creates a verified ownership record linked to the product’s unique serial or QR code.",
    icon: ShieldCheck,
  },
  {
    number: 4,
    title: "Service & Reminder Automation",
    description:
      "Customers receive reminders, service updates, and support notifications throughout the warranty lifecycle.",
    icon: Bell,
  },
];

export default function DigitalWarranty() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Digital Warranty Platform | Smart Product Warranty Management
        </title>

        <meta
          name="description"
          content="Digitize product warranties with QR-based digital warranty solutions that simplify product registration, warranty validation, and customer support."
        />

        <meta
          name="keywords"
          content="digital warranty system, product warranty management software, QR warranty platform, electronic warranty registration"
        />
      </Helmet>
      <div className="min-h-screen bg-white">
        {/* HERO */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-linear-to-b from-indigo-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-indigo-300/25 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-8 sm:px-10 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 bg-white/90 backdrop-blur rounded-full text-indigo-700 text-sm font-semibold uppercase tracking-wider border border-indigo-100 shadow-sm">
                  <ClipboardCheck className="w-5 h-5" />
                  Warranty Automation
                </div>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-slate-900">
                  {solution.title}
                </h1>

                <p className="text-xl text-slate-700 max-w-xl mx-auto lg:mx-0 mb-10">
                  {solution.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center gap-3 px-7 py-3.5 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-600/25 ring-1 ring-inset ring-white/15"
                    whileHover={{ scale: 1.03 }}
                  >
                    Book Demo
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#benefits"
                    className="inline-flex items-center gap-3 px-7 py-3.5 border border-slate-300 text-slate-800 rounded-xl font-semibold bg-white/80 shadow-sm hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    whileHover={{ scale: 1.03 }}
                  >
                    See Benefits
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
                  alt="Digital Warranty"
                  className="w-full max-w-md lg:max-w-lg object-contain"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* DESCRIPTION */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-5xl mx-auto">
            <motion.p
              className="text-xl md:text-2xl leading-relaxed text-slate-700 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              {solution.detailedDescription}
            </motion.p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-4">
                How Digital Warranty Works
              </h2>

              <p className="text-lg text-slate-600 leading-relaxed">
                A seamless digital experience for customers and service teams.
              </p>
            </motion.div>

            <div className="space-y-12">
              {steps.map((step, idx) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    className="flex gap-6 items-start bg-white rounded-2xl p-8 shadow-soft border border-slate-200/80"
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                  >
                    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-indigo-600 text-white text-2xl font-bold">
                      {step.number}
                    </div>

                    <div>
                      <div className="flex items-center gap-4 mb-3">
                        <Icon className="w-8 h-8 text-indigo-600" />
                        <h3 className="text-2xl font-bold text-slate-900">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-lg text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section id="benefits" className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
                Key Benefits
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {solution.benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
                >
                  <div className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
                    <span className="text-lg text-slate-800 font-medium">
                      {benefit}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <motion.div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-5">
                Ideal For
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4">
              {solution.useCases.map((useCase, idx) => (
                <span
                  key={idx}
                  className="px-6 py-3 bg-indigo-50 text-indigo-700 rounded-full text-base font-medium border border-indigo-100"
                >
                  {useCase}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-slate-900 mb-6">
              Digital Warranty Workflow
            </h2>

            <p className="text-xl text-slate-600 mb-12">
              A simple process connecting product purchase, ownership
              verification, and service management.
            </p>

            <img
              src={workflowImg}
              alt="Digital Warranty Workflow"
              className="w-full max-w-6xl mx-auto rounded-3xl shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/5"
            />
          </div>
        </section>

        {/* CTA */}
        <CTASection
          headline="Ready to Modernize Your Warranty Experience?"
          subtext="Activate warranties instantly, reduce fraud, and build stronger customer relationships with QR-powered digital warranty management."
          primaryCta="Get a Demo"
          secondaryCta="Talk to Our Team"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
