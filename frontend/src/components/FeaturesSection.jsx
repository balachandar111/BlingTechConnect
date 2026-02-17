// src/components/FeaturesSection.jsx
import { motion } from "framer-motion";
import { Shield, Database, MessageSquare, Bot } from "lucide-react";

const features = [
  {
    title: "Secure & Scalable QR Technology",
    desc: "Unique, encrypted, single-use & dynamic QR codes that prevent cloning.",
    icon: Shield,
  },
  {
    title: "Unified Intelligence Platform",
    desc: "Centralized scan events, customer actions & analytics for optimization.",
    icon: Database,
  },
  {
    title: "Multi-Channel Customer Engagement",
    desc: "WhatsApp, SMS, web/app — no extra downloads needed.",
    icon: MessageSquare,
  },
  {
    title: "Automation & AI-Driven Rules Engine",
    desc: "Adaptive logic for rewards, notifications & campaigns.",
    icon: Bot,
  },
];

// Animation Variants
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.16 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 14,
      duration: 0.7,
    },
  },
};

export default function FeaturesSection() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header with badge */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-block px-5 py-2 mb-5 text-sm font-semibold tracking-wider uppercase bg-indigo-100 text-indigo-700 rounded-full">
            What Sets Us Apart
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            Core Advantages
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Purpose-built for brands serious about protection, insights, and
            loyalty.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100/70 flex flex-col items-center text-center overflow-hidden"
            >
              {/* Top gradient accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-indigo-500 via-blue-500 to-purple-500 opacity-90 group-hover:opacity-100 transition-opacity" />

              {/* Icon circle */}
              <div className="w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center mb-7 shadow-sm group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
                <feature.icon
                  className="w-10 h-10 text-indigo-600"
                  strokeWidth={2}
                />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-700 transition-colors">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-base grow">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
