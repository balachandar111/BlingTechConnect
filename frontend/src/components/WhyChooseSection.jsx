// src/components/WhyChooseSection.jsx
import { motion } from "framer-motion";

const whyChoose = [
  "Actionable insights vs just data — understanding customer behavior",
  "Performance-backed loyalty mechanics — cashback & scratch campaigns that increase repeat buys",
  "Flexible integration — works with 3PL, SAP/ERP, payment systems, retail networks",
  "Privacy & compliance first — brand-owned customer data",
  "Modular scale at your pace — deploy only what you need today",
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-block px-5 py-2 mb-5 text-sm font-semibold tracking-wider uppercase bg-blue-100 text-blue-700 rounded-full">
            Why Choose Us
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            Why Brands Choose Bling Tech Connect
          </h2>
        </motion.div>

        {/* List */}
        <motion.ul
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {whyChoose.map((point, idx) => (
            <motion.li
              key={idx}
              variants={item}
              className="flex items-start gap-5 bg-gray-50 p-7 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mt-1">
                <span className="text-green-600 text-xl font-bold">✓</span>
              </div>
              <span className="text-lg text-gray-700 leading-relaxed">
                {point}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
