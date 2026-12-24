import { motion } from "framer-motion";

export default function FeatureCard({ title, description, icon }) {
  return (
    <motion.div
      className="bg-surface rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-line"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted leading-relaxed">{description}</p>
    </motion.div>
  );
}
