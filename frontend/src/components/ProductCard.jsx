import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

export default function ProductCard({
  title,
  subtitle,
  description,
  icon, // string e.g. "ShoppingCart", "Bot"
  keyCapabilities = [], // array from products.js
  bestFor = [], // optional array
  businessImpact, // string
  cta = "Learn More",
}) {
  // Dynamic Lucide icon with fallback
  const IconComponent = LucideIcons[icon] || LucideIcons.Package;

  return (
    <motion.div
      className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 h-full flex flex-col transition-all duration-300 group hover:shadow-2xl hover:border-indigo-200 hover:-translate-y-2"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25 }}
    >
      {/* Icon */}
      <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-linear-to-br from-indigo-50 to-blue-50 text-indigo-600 group-hover:from-indigo-100 group-hover:to-blue-100 transition-colors duration-300">
        <IconComponent className="w-8 h-8" strokeWidth={1.8} />
      </div>

      {/* Title & Subtitle */}
      <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors">
        {title}
      </h3>
      {subtitle && (
        <p className="text-lg font-medium text-indigo-600 mb-4">{subtitle}</p>
      )}

      {/* Description */}
      {/* <p className="text-gray-600 leading-relaxed mb-6 grow">{description}</p> */}

      {/* Key Capabilities (bullets) */}
      {/* {keyCapabilities.length > 0 && (
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-500 mb-3">
            Key Capabilities
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            {keyCapabilities.slice(0, 5).map(
              (
                cap,
                idx, // limit for space
              ) => (
                <li key={idx} className="flex items-start gap-2">
                  <LucideIcons.CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ),
            )}
          </ul>
        </div>
      )} */}

      {/* Business Impact / Best For */}
      {/* {(businessImpact || bestFor?.length > 0) && (
        <div className="mb-6">
          {businessImpact && (
            <p className="text-sm text-gray-700 mb-3 italic">
              <span className="font-semibold">Impact:</span> {businessImpact}
            </p>
          )}
          {bestFor?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {bestFor.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )} */}

      {/* CTA */}
      <motion.button
        className="mt-auto w-full px-6 py-3 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {cta}
        <LucideIcons.ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
      </motion.button>
    </motion.div>
  );
}
