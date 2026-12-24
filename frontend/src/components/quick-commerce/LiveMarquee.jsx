import { motion, useReducedMotion } from "framer-motion";
import { qcLiveNow } from "../../data/quickCommerce";

/** Endless horizontal ticker. Pauses on hover, static for reduced-motion users. */
export default function LiveMarquee() {
  const reduce = useReducedMotion();
  const items = [...qcLiveNow, ...qcLiveNow];
  return (
    <div className="group overflow-hidden" aria-label="Products live by platform">
      <motion.div
        className="flex w-max gap-4 group-hover:[animation-play-state:paused]"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        whileHover={{ transition: { duration: 80 } }}
      >
        {items.map((it, i) => (
          <div
            key={i}
            className="flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-surface px-6 py-3 shadow-sm"
          >
            <span className="font-semibold text-foreground">{it.platform}</span>
            <span className="text-2xl font-extrabold gradient-text">{it.count}</span>
            <span className="text-sm text-muted">products live</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
