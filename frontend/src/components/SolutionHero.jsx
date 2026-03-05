import { motion } from "framer-motion";

export default function SolutionHero({
  icon: Icon,
  badge,
  title,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  primaryLink = "/contact",
  secondaryLink,
  gradient = "from-blue-50 to-white",
  primaryColor = "from-blue-600 to-indigo-600",
  borderColor = "border-blue-600",
  textColor = "text-blue-700",
}) {
  return (
    <section
      className={`relative py-20 md:py-24 lg:py-28 bg-linear-to-b ${gradient} overflow-hidden`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div
              className={`inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white rounded-full ${textColor} font-medium border border-gray-100 shadow-sm`}
            >
              {Icon && <Icon className="w-5 h-5" />}
              {badge}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-6 text-gray-900">
              {title}
            </h1>

            <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              {primaryCta && (
                <motion.a
                  href={primaryLink}
                  className={`inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r ${primaryColor} text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {primaryCta}
                </motion.a>
              )}

              {secondaryCta && (
                <motion.a
                  href={secondaryLink}
                  className={`inline-flex items-center justify-center gap-3 px-8 py-4 border-2 ${borderColor} ${textColor} rounded-xl font-semibold bg-white hover:bg-gray-50 transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {secondaryCta}
                </motion.a>
              )}
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          {image && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="flex justify-center lg:justify-end"
            >
              <img
                src={image}
                alt={title}
                className="w-full max-w-md lg:max-w-lg max-h-125 object-contain"
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
