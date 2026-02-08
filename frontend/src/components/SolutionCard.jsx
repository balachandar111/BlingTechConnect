import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import * as LucideIcons from "lucide-react";

export default function SolutionCard({
  title,
  subtitle,
  description,
  icon,
  benefits = [],
  path,
}) {
  // Dynamic Lucide icon
  const IconComponent = LucideIcons[icon] || LucideIcons.Shield; // fallback

  return (
    <Link to={path} className="block h-full group">
      <motion.div
        className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-gray-100 h-full flex flex-col transition-all duration-300 group-hover:shadow-2xl group-hover:border-indigo-200 group-hover:-translate-y-2"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.25 }}
      >
        {/* Icon */}
        <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-linear-to-br from-indigo-50 to-blue-50 text-indigo-600 group-hover:from-indigo-100 group-hover:to-blue-100 transition-colors duration-300">
          <IconComponent className="w-8 h-8" strokeWidth={1.8} />
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors">
          {title}
        </h3>
        {subtitle && (
          <p className="text-lg font-medium text-indigo-600 mb-4">{subtitle}</p>
        )}

        {/* Short description */}
        {/* <p className="text-gray-600 leading-relaxed mb-6 grow">{description}</p> */}

        {/* Benefits bullets (if provided) */}
        {/* {benefits.length > 0 && (
          <ul className="space-y-2 mb-6 text-sm text-gray-700">
            {benefits.slice(0, 4).map(
              (
                benefit,
                idx, // limit to 4 for space
              ) => (
                <li key={idx} className="flex items-start gap-2">
                  <LucideIcons.CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ),
            )}
          </ul>
        )} */}

        {/* CTA */}
        <div className="flex items-center text-indigo-600 font-semibold group-hover:text-indigo-800 transition-colors mt-auto">
          Learn More
          <LucideIcons.ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </motion.div>
    </Link>
  );
}
