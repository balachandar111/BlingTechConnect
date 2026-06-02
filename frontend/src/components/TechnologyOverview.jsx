import { motion } from "framer-motion";
import {
  Code2,
  Cloud,
  Smartphone,
  Workflow,
  Database,
  Shield,
} from "lucide-react";

const capabilities = [
  {
    icon: Code2,
    title: "Custom Software",
    description: "Web applications, enterprise systems, and SaaS platforms.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile solutions.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud-native applications and infrastructure.",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    description: "Streamline workflows and improve operational efficiency.",
  },
  {
    icon: Database,
    title: "System Integration",
    description: "Connect ERP, CRM, APIs, and third-party platforms.",
  },
  {
    icon: Shield,
    title: "Secure Architecture",
    description: "Built with performance, reliability, and security in mind.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function TechnologyOverview() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:40px_40px] opacity-40" />

      <div className="container mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="max-w-4xl mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm tracking-wide"
          >
            TECHNOLOGY SERVICES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-5xl lg:text-6xl font-bold text-slate-900 leading-tight"
          >
            Engineering Digital Products{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              That Drive Business Growth
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-xl text-slate-600 leading-relaxed"
          >
            We transform ambitious ideas into robust, scalable digital solutions
            through expert software development, cloud architecture, and
            enterprise integration.
          </motion.p>
        </div>

        {/* Capabilities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.4, ease: "easeOut" },
                }}
                className="group bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 relative overflow-hidden"
              >
                {/* Hover accent line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Icon Container */}
                <motion.div
                  whileHover={{
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center mb-8 group-hover:shadow-lg transition-all"
                >
                  <Icon className="w-8 h-8 text-blue-600 group-hover:text-blue-700 transition-colors duration-300" />
                </motion.div>

                <h3 className="text-2xl font-semibold text-slate-900 mb-4 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-relaxed text-[17px]">
                  {item.description}
                </p>

                {/* Learn more link */}
                {/* <div className="mt-8 flex items-center gap-2 text-blue-600 font-medium text-sm group-hover:gap-3 transition-all duration-300">
                  Learn more
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.8,
                      ease: "easeInOut",
                    }}
                  >
                    →
                  </motion.span>
                </div> */}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
