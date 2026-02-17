// src/components/SolutionsSection.jsx
import { motion } from "framer-motion";
import { solutions } from "../data/solutions";
import SolutionCard from "./SolutionCard";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 110, damping: 14 },
  },
};

export default function SolutionsSection() {
  return (
    <section className="py-20 lg:py-28 px-4 bg-gray-50">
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
            Core Solutions
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            Our Core Solutions
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Secure your supply chain, protect authenticity, engage customers,
            and gain retail intelligence — all powered by advanced QR-based
            product intelligence.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {solutions.map((solution) => (
            <motion.div key={solution.id} variants={item}>
              <SolutionCard {...solution} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
