// src/components/VerificationWidgetSection.jsx
import { motion } from "framer-motion";
import VerificationWidget from "./VerificationWidget";

export default function VerificationWidgetSection() {
  return (
    <section className="py-20 lg:py-28 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header with badge */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-block px-5 py-2 mb-5 text-sm font-semibold tracking-wider uppercase bg-purple-100 text-purple-700 rounded-full">
            Instant Trust
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            Instant Product Verification
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Let customers scan and verify authenticity in seconds — build trust
            right at the point of purchase.
          </p>
        </motion.div>

        {/* Widget Container */}
        <motion.div
          className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-linear-to-br from-white to-gray-50"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            type: "spring",
            stiffness: 100,
          }}
        >
          <VerificationWidget />

          {/* Placeholder preview (remove once your widget is ready) */}
          <div className="p-10 lg:p-16 text-center">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-purple-100 flex items-center justify-center">
              <span className="text-5xl text-purple-600 font-bold">QR</span>
            </div>

            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
              Scan to Verify Authenticity
            </h3>

            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Enter a product code, scan a QR, or upload a photo — instant
              verification powered by our secure engine.
            </p>

            <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-inner border border-gray-200">
              <input
                type="text"
                placeholder="Enter QR code or serial number..."
                className="w-full px-5 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-lg mb-4"
              />
              <button className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-lg rounded-xl transition-colors shadow-md">
                Verify Now
              </button>
            </div>

            <p className="mt-8 text-sm text-gray-500">
              Real-time check • No app required • Blockchain-backed security
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
