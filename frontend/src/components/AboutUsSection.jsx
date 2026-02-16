// AboutUsSection.jsx
import { motion } from "framer-motion";

export default function AboutUsSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            className="space-y-8 order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              About Bling Tech Connect
            </h2>

            <div className="space-y-6 text-lg sm:text-xl text-gray-700 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                At Bling Tech Connect, we empower brands with a powerful
                ecosystem that blends smart product traceability, authenticity
                verification, and customer retention tools — all through
                innovative QR-based solutions.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.35 }}
              >
                From dynamic track & trace systems to reward-driven customer
                engagement, we enable brands to unlock deeper insights, stronger
                loyalty, and measurable sales growth.
              </motion.p>

              <motion.p
                className="font-semibold italic text-indigo-700 text-xl sm:text-2xl pt-4"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                We believe every product has a story — and customers should be a
                part of it.
              </motion.p>
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            className="relative order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            {/* You can replace this with your real image */}
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=2070"
              alt="Bling Tech Connect team working on innovative QR solutions"
              className="w-full h-auto object-cover aspect-4/3 lg:aspect-square"
              loading="lazy"
            />

            {/* Optional subtle overlay gradient */}
            <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
