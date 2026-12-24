// src/pages/products/CustomApps.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  AppWindow,
  Smartphone,
  Monitor,
  Code,
  Cloud,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import CTASection from "../../components/CTASection";
import { products } from "../../data/products";
import { Helmet } from "react-helmet-async";

import bannerImg from "/assets/custom-application-development-banner-mobile.png";
import ProjectGallery from "../../components/ProjectGallery";

let product = products.find((p) => p.path === "/products/custom-apps");

if (!product) {
  // Fallback in case data is missing
  product = {
    title: "Customized Mobile & Web Applications",
    subtitle: "Built for Your Business. Scaled for Growth.",
    description:
      "We design and develop custom mobile apps and web platforms tailored to your operational needs — from dealer apps and loyalty apps to internal dashboards and enterprise portals. Cloud-native, scalable, secure.",
    icon: "AppWindow",
    keyCapabilities: [
      "Dealer & retailer apps",
      "Customer loyalty & rewards apps",
      "Internal operations dashboards",
      "Admin & analytics portals",
    ],
    technology: "Cloud-native, scalable, secure",
    delivery: "Agile, milestone-based",
  };
}

const projectArray = [
  {
    id: 1,
    title: "Order Management Mobile App",
    description: "Real-time inventory & order management for retailers",
    image1: "/assets/manimark-app-1.png",
    image2: "/assets/manimark-app-2.png",
    tags: ["React Native", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "Customer Loyalty & Rewards Platform",
    description: "Points, tiers, personalized offers",
    image1: "/assets/bling-reward-app-2.png",
    image2: "/assets/blingreward-dashboard-1.png",
    tags: ["Angular", "MongoDB", "NestJs"],
  },
  {
    id: 3,
    title: "Customized Reward Platform",
    description: "Analytics, reporting & Reward management portal",
    image1: "/assets/navab-portel-app-1.png",
    image2: "/assets/navab-portel-app-2.png",
    tags: ["Next.js", "TypeScript", "MySQL"],
  },
  {
    id: 4,
    title: "Field Sales & CRM Mobile App",
    description: "sales order tracking & order capture",
    image1: "/assets/vigneshmetal-app-1.png",
    image2: "/assets/vigneshmetal-app-2.png",
    tags: ["React Native", "NestJs", "GraphQL"],
  },
  {
    id: 5,
    title: "Scratch and Win Reward System",
    description:
      "Scratch and win campaign system with QR and kiosk participation and bulk campaign management",
    image1: "/assets/scratch-and-win-1.png",
    image2: "/assets/scratch-and-win-2.png",
    tags: ["React", "NodeJs", "PostgreSQL"],
  },
];

export default function CustomApps() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Custom Application Development | Enterprise Software Solutions
        </title>

        <meta
          name="description"
          content="Build scalable web and mobile applications tailored to your business needs with our custom software development services."
        />

        <meta
          name="keywords"
          content="custom software development, enterprise application development, web application development services"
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
                  <AppWindow className="w-5 h-5" />
                  Custom Development Solution
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight mb-6 text-white">
                  {product.title}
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
                    Start Your Custom Project
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    href="#capabilities"
                    className="btn btn-outline-dark !gap-3 !px-7 !py-3.5"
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
                  alt="Custom Application Development"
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

            {/* Technology & Delivery Highlights */}
            <div className="mt-12 grid md:grid-cols-2 gap-8">
              <motion.div
                className="bg-linear-to-br from-surface-2 to-surface-2 p-8 rounded-2xl border border-amber-500/30 shadow-sm"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Technology Stack
                </h3>
                <p className="text-lg text-foreground">
                  {product.technology ||
                    "Cloud-native, scalable, secure architecture built for performance and future growth."}
                </p>
              </motion.div>

              <motion.div
                className="bg-linear-to-br from-surface-2 to-surface-2 p-8 rounded-2xl border border-amber-500/30 shadow-sm"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Delivery Model
                </h3>
                <p className="text-lg text-foreground">
                  {product.delivery ||
                    "Agile development with clear milestones, regular demos, and transparent progress tracking."}
                </p>
              </motion.div>
            </div>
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
                Key Application Types
              </h2>
              <p className="text-lg text-muted leading-relaxed">
                Tailored solutions for your exact business needs
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {product.keyCapabilities.map((cap, idx) => (
                <motion.div
                  key={idx}
                  className="bg-surface rounded-2xl p-7 shadow-soft border border-line hover:-translate-y-1 hover:shadow-lift hover:border-amber-500/30 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    {idx === 0 && (
                      <Smartphone className="w-7 h-7 text-status-amber shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 1 && (
                      <Monitor className="w-7 h-7 text-status-amber shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 2 && (
                      <Code className="w-7 h-7 text-status-amber shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                    )}
                    {idx === 3 && (
                      <Cloud className="w-7 h-7 text-status-amber shrink-0 mt-1 group-hover:scale-110 transition-transform" />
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

        {/* Our Projects Gallery */}
        <ProjectGallery projects={projectArray} />

        {/* Final CTA */}
        <CTASection
          headline="Ready to Build Your Custom Solution?"
          subtext="From dealer apps to loyalty portals and enterprise dashboards — get a tailored, scalable application built exactly for your business."
          primaryCta="Start Your Project"
          secondaryCta="Book Free Consultation"
          primaryLink="/contact"
          secondaryLink="/contact"
        />
      </div>
    </>
  );
}
