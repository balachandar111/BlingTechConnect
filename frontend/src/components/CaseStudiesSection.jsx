// src/components/CaseStudiesSection.jsx
import { motion } from "framer-motion";
import { TrendingUp, Package, Users, BarChart3 } from "lucide-react";

const caseStudies = [
  {
    title: "Tea Brand & Restock Campaign",
    stats: [
      "20% uplift in repeat orders within 30 days",
      "35% scan participation rate",
      "45% conversion on WhatsApp restock alerts",
    ],
  },
  {
    title: "Regional FMCG + Scratch Rewards",
    stats: [
      "18% incremental purchase lift from scratch coupons",
      "12% new customer acquisition via referrals",
    ],
  },
];

const statIcons = {
  uplift: TrendingUp,
  conversion: TrendingUp,
  participation: Users,
  acquisition: Users,
  orders: Package,
  lift: TrendingUp,
  rate: BarChart3,
};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function CaseStudiesSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-block px-5 py-2 mb-5 text-sm font-semibold tracking-wider uppercase bg-green-100 text-green-700 rounded-full">
            Real Results
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            Proven Results
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Real brands, real impact — see how our QR-powered solutions deliver
            measurable growth.
          </p>
        </motion.div>

        {/* Case studies grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative bg-linear-to-br from-gray-50 to-white rounded-2xl p-8 lg:p-10 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100/70 flex flex-col"
            >
              {/* Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-green-400 via-emerald-500 to-teal-500 rounded-t-2xl" />

              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8 group-hover:text-green-700 transition-colors">
                {study.title}
              </h3>

              <ul className="space-y-5 grow">
                {study.stats.map((stat, idx) => {
                  // Simple keyword-based icon matching
                  let Icon = TrendingUp;
                  if (
                    stat.toLowerCase().includes("conversion") ||
                    stat.toLowerCase().includes("rate")
                  ) {
                    Icon = TrendingUp;
                  } else if (
                    stat.toLowerCase().includes("participation") ||
                    stat.toLowerCase().includes("acquisition")
                  ) {
                    Icon = Users;
                  } else if (
                    stat.toLowerCase().includes("orders") ||
                    stat.toLowerCase().includes("lift")
                  ) {
                    Icon = Package;
                  }

                  return (
                    <li
                      key={idx}
                      className="flex items-start gap-4 text-lg text-gray-700 leading-relaxed"
                    >
                      <div className="mt-1 shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <Icon
                          className="w-5 h-5 text-green-600"
                          strokeWidth={2.5}
                        />
                      </div>
                      <span>{stat}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
