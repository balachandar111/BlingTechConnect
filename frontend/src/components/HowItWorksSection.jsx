import { motion } from "framer-motion";
import { Tag, ScanLine, Megaphone, TrendingUp } from "lucide-react";

const howItWorks = [
  {
    step: 1,
    title: "Tag Your Products",
    desc: "Assign unique QR to every product/batch/box.",
    icon: Tag,
  },
  {
    step: 2,
    title: "Track Scans & Movements",
    desc: "Capture events across channels — store, warehouse, customer.",
    icon: ScanLine,
  },
  {
    step: 3,
    title: "Launch Engagement Campaigns",
    desc: "Send restock, rewards, referrals via WhatsApp/SMS.",
    icon: Megaphone,
  },
  {
    step: 4,
    title: "Convert Better & Re-Order Faster",
    desc: "Optimize offers, reduce churn, grow repeat revenue.",
    icon: TrendingUp,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 15 },
  },
};

export default function HowItWorksSection() {
  return (
    <section className="py-20 lg:py-28 bg-linear-to-b from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-block px-5 py-2 mb-5 text-sm font-semibold tracking-wider uppercase bg-indigo-100 text-indigo-700 rounded-full">
            Simple 4-Step Flow
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            How It Works
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From tagging products to driving repeat revenue — everything happens
            in four clear, powerful steps.
          </p>
        </motion.div>

        {/* Steps + connectors */}
        <div className="relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-[44%] left-0 right-0 h-0.5 bg-linear-to-r from-gray-200 via-indigo-300 to-gray-200 z-0 pointer-events-none" />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 relative z-10"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {howItWorks.map((step, index) => (
              <motion.div
                key={step.step}
                variants={item}
                className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100/80 flex flex-col items-center text-center"
              >
                {/* Step number - floating top-left */}
                <div className="absolute -top-5 -left-5 w-14 h-14 rounded-full bg-linear-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg z-10 group-hover:scale-110 transition-transform">
                  {step.step}
                </div>

                {/* Icon circle */}
                <div className="w-24 h-24 rounded-full bg-indigo-50 flex items-center justify-center mb-7 group-hover:bg-indigo-100 transition-colors shadow-sm">
                  <step.icon
                    className="w-12 h-12 text-indigo-600"
                    strokeWidth={2}
                  />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-base">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
