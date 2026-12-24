// src/pages/products/AiChatbot.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  Bot,
  MessageSquare,
  PackageCheck,
  HelpCircle,
  Users,
  Globe,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { products } from "../../data/products";
import { Helmet } from "react-helmet-async";

import bannerMobileImg from "/assets/ai-chatbot-banner-mobile.png";

let product = products.find((p) => p.path === "/products/ai-chatbot");

if (!product) {
  // Fallback in case data is missing
  product = {
    title: "AI Chatbot for Customer, Dealer & Support Automation",
    subtitle: "24/7 Intelligent Conversations That Convert",
    description:
      "AI-powered chatbot automates customer engagement, dealer queries, order tracking, and support requests across WhatsApp, web, and mobile platforms. Handles FAQs, knowledge base automation, lead qualification, follow-ups, and multilingual support.",
    icon: "Bot",
    keyCapabilities: [
      "AI-driven customer & dealer support",
      "Order status & shipment updates",
      "FAQ & knowledge base automation",
      "Lead qualification & follow-ups",
      "Multilingual support",
    ],
    businessImpact:
      "Reduced support cost, faster response times, better engagement",
  };
}

export default function AiChatbot() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>AI Chatbot for Business | Intelligent Customer Support</title>

        <meta
          name="description"
          content="Automate customer interactions with AI powered chatbot solutions for websites, mobile apps, and customer support systems."
        />

        <meta
          name="keywords"
          content="AI chatbot platform, customer support chatbot, AI automation chatbot, business chatbot solution"
        />
      </Helmet>
      <div className="min-h-screen bg-surface">
        {/* Hero */}
        <section className="relative py-14 md:py-16 lg:py-20 bg-ink-glow text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden />
        <div className="absolute -top-32 -right-24 w-[30rem] h-[30rem] rounded-full bg-brand-500/20 blur-3xl animate-blob" aria-hidden />
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2.5 mb-6 pl-4 pr-5 py-2 glass rounded-full text-brand-copy text-sm font-semibold uppercase tracking-wider">
                  <Bot className="w-5 h-5" />
                  AI Automation Solution
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-white">
                  AI Chatbot for Customer & Dealer Support Automation
                </h1>

                <p className="text-lg md:text-xl text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {product.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                  <motion.a
                    href="/contact"
                    className="btn btn-mint !gap-3 !px-7 !py-3.5"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    Deploy Your AI Chatbot
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#capabilities"
                    className="btn btn-outline-dark !gap-3 !px-7 !py-3.5"
                    whileHover={{ scale: 1.03 }}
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
                  src={bannerMobileImg}
                  alt="AI Chatbot"
                  className="w-full max-w-md lg:max-w-lg max-h-125 object-contain rounded-3xl bg-surface p-5 ring-1 ring-white/20 shadow-glow"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Description */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
          <div className="max-w-5xl mx-auto">
            <motion.p
              className="text-xl md:text-2xl leading-relaxed text-foreground text-center max-w-4xl mx-auto"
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
          className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-canvas-alt to-surface"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-foreground mb-5">
                Key Capabilities
              </h2>
              <p className="text-lg text-muted leading-relaxed">
                How our AI chatbot transforms support and engagement
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {product.keyCapabilities.map((cap, idx) => (
                <motion.div
                  key={idx}
                  className="bg-surface rounded-2xl p-7 shadow-soft border border-line hover:-translate-y-1 hover:shadow-lift hover:border-line transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    {idx === 0 && (
                      <Bot className="w-7 h-7 text-violet-copy shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 1 && (
                      <PackageCheck className="w-7 h-7 text-violet-copy shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 2 && (
                      <HelpCircle className="w-7 h-7 text-violet-copy shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 3 && (
                      <Users className="w-7 h-7 text-violet-copy shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 4 && (
                      <Globe className="w-7 h-7 text-violet-copy shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    <span className="text-lg font-medium text-foreground">
                      {cap}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Business Impact & Best For */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            {/* Impact */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Business Impact
              </h3>
              <p className="text-xl text-foreground leading-relaxed">
                {product.businessImpact}
              </p>
            </motion.div>

            {/* Best For (placeholder – add real data if you have it) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Best For
              </h3>
              <div className="flex flex-wrap gap-4">
                {[
                  "Customer Support Teams",
                  "Dealer Networks",
                  "E-commerce Brands",
                  "Multilingual Operations",
                  "High-Volume Inquiries",
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-5 py-2.5 bg-surface-2 text-violet-copy rounded-full text-base font-medium border border-line"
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
          headline="Ready for 24/7 Intelligent Support?"
          subtext="Automate customer & dealer conversations, reduce costs, and boost engagement with AI-powered chat across WhatsApp, web, and mobile."
          primaryCta="Deploy Your Chatbot"
          secondaryCta="Book Free Consultation"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
