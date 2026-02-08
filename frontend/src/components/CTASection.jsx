import { motion } from "framer-motion";

export default function CTASection({
  headline,
  subtext,
  primaryCta,
  secondaryCta,
  primaryLink,
  secondaryLink,
}) {
  return (
    <motion.section
      className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-600 to-indigo-600 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {headline}
        </motion.h2>
        <motion.p
          className="text-xl mb-8 opacity-90"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtext}
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.a
            href={primaryLink}
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:shadow-2xl transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {primaryCta}
          </motion.a>
          {secondaryCta && (
            <motion.a
              href={secondaryLink}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {secondaryCta}
            </motion.a>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
