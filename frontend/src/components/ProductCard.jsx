import { motion } from "framer-motion";

export default function ProductCard({ title, description, methods, cta }) {
  return (
    <motion.div
      className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

      {/* Verification Methods */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-500 mb-3">
          Supported Methods:
        </p>
        <div className="flex flex-wrap gap-2">
          {methods.map((method, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium"
            >
              {method}
            </span>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <motion.button
        className="w-full px-6 py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {cta}
      </motion.button>
    </motion.div>
  );
}
