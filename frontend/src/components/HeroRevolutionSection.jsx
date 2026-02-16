// SimpleTextBlock.jsx
import { motion } from "framer-motion";

export default function HeroRevolutionSection() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-10 lg:px-16 max-w-5xl">
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          {/* Heading */}
          <motion.h2
            variants={item}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight tracking-tight text-gray-900 mb-8 md:mb-10"
          >
            Revolutionize Your Brand’s{" "}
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
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium leading-relaxed max-w-4xl mx-auto"
          >
            Secure your supply chain, engage customers, and build loyalty with a
            next-gen QR product intelligence and rewards platform.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
