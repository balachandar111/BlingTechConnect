import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

export default function IndustryCard({ title, icon, description }) {
  // Dynamic Lucide icon with fallback
  const IconComponent = LucideIcons[icon] || LucideIcons.Building2;

  return (
    <motion.div
      className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 text-center h-full flex flex-col transition-all duration-300 group hover:shadow-2xl hover:border-purple-200 hover:-translate-y-2"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25 }}
    >
      {/* Icon with background accent */}
      <div className="mx-auto mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-linear-to-br from-purple-50 to-indigo-50 text-purple-600 group-hover:from-purple-100 group-hover:to-indigo-100 transition-colors duration-300">
        <IconComponent className="w-9 h-9" strokeWidth={1.6} />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-700 transition-colors">
        {title}
      </h3>

      {/* Description */}
      {/* <p className="text-gray-600 leading-relaxed grow">{description}</p> */}
    </motion.div>
  );
}
