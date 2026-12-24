import { motion } from "framer-motion";
import { ArrowRight, QrCode, ShieldCheck, UsersRound } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-surface-2 via-surface-2/50 to-surface-2/30">
      {/* Background blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute bottom-10 left-1/4 w-64 h-64 bg-brand-300/15 rounded-full blur-3xl animate-pulse delay-2000" />

      {/* QR texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden
      >
        <div className="w-full h-full bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%2220%22 height=%2220%22 fill=%22%23000%22/><rect x=%2240%22 y=%2240%22 width=%2220%22 height=%2220%22 fill=%22%23000%22/></svg>')] bg-repeat" />
      </div>

      <motion.div
        className="relative z-10 text-center px-6 sm:px-10 max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Headline */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-8"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Revolutionize Your Brand’s <br className="hidden sm:block" />
          <span className="bg-linear-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Product Trust,
          </span>{" "}
          <span className="bg-linear-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Traceability
          </span>{" "}
          &{" "}
          <span className="bg-linear-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
            Engagement
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-foreground font-medium max-w-4xl mx-auto mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Secure your supply chain, engage customers, and build loyalty with a
          next-gen QR product intelligence and rewards platform.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <a
            href="/contact?type=demo"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-linear-to-r from-indigo-600 to-blue-600 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-2xl transition"
          >
            Get a Demo
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="/contact?type=consultation"
            className="inline-flex items-center gap-3 px-10 py-5 border-2 border-indigo-600 text-accent-copy font-semibold text-lg rounded-xl hover:bg-surface-2 transition"
          >
            Free Consultation
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center gap-10 text-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-status-green" />
            Counterfeit Protection
          </div>
          <div className="flex items-center gap-3">
            <QrCode className="w-6 h-6 text-accent-copy" />
            QR Traceability
          </div>
          <div className="flex items-center gap-3">
            <UsersRound className="w-6 h-6 text-violet-copy" />
            Customer Loyalty
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
