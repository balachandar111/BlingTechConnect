import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";

export default function CTASection({
  headline = "Ready to Revolutionize Your Brand’s Trust, Traceability & Loyalty?",
  subtext = "Secure your supply chain, engage customers directly via QR, and unlock measurable growth with our advanced QR-based product intelligence platform.",
  primaryCta = "Get a Demo",
  secondaryCta = "Book Free Consultation",
  primaryLink = "/contact?type=demo",
  secondaryLink = "/contact?type=consultation",
}) {
  return (
    <motion.section
      className="relative py-20 md:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-indigo-600 via-blue-600 to-purple-700 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {/* Subtle animated overlay for depth */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.15)_0%,transparent_50%)]"></div>
      </div>

      <div className="relative max-w-5xl mx-auto text-center z-10">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight drop-shadow-md"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {headline}
        </motion.h2>

        <motion.p
          className="text-lg sm:text-xl md:text-2xl font-light opacity-95 max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {subtext}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-5 md:gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {/* Primary CTA */}
          <motion.a
            href={primaryLink}
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-indigo-700 font-bold text-lg rounded-xl shadow-2xl hover:shadow-3xl hover:bg-linear-to-r hover:from-white hover:to-gray-50 transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles className="w-5 h-5 text-indigo-600 group-hover:text-indigo-800 transition-colors" />
            <span>{primaryCta}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>

          {/* Secondary CTA */}
          {secondaryCta && (
            <motion.a
              href={secondaryLink}
              className="group inline-flex items-center gap-3 px-10 py-5 border-2 border-white/80 text-white font-bold text-lg rounded-xl hover:bg-white/15 hover:border-white transition-all duration-300 backdrop-blur-sm"
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <CalendarCheck className="w-5 h-5" />
              {secondaryCta}
              <ArrowRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
            </motion.a>
          )}
        </motion.div>

        {/* Optional small trust line below buttons */}
        <motion.p
          className="mt-8 text-sm md:text-base opacity-80"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          No credit card required • Free consultation • Quick setup
        </motion.p>
      </div>
    </motion.section>
  );
}
