import { motion } from "framer-motion";

/** Fade/slide-in on scroll. Wrap any block. */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  className = "",
  as = "div",
}) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
