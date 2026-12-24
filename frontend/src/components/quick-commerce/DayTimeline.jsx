import { motion } from "framer-motion";
import { qcSignature as s } from "../../data/quickCommerce";

/** Signature "Day N" timeline. The progress line fills as it scrolls into view. */
export default function DayTimeline() {
  return (
    <section className="relative overflow-hidden bg-canvas-alt py-20 lg:py-28 px-5 sm:px-8 lg:px-12 text-foreground">
      <div className="absolute inset-0 bg-dots opacity-10" aria-hidden />
      <div className="relative max-w-5xl mx-auto text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-copy">Our signature</p>
        <h2 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight">
          Day <span className="gradient-text">{s.day}.</span>
        </h2>
        <p className="mt-4 text-xl text-muted">{s.title}</p>
        <p className="mt-2 text-muted">{s.note}</p>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[11px] h-1 rounded-full bg-line" />
          <motion.div
            className="absolute left-0 top-[11px] h-1 rounded-full bg-linear-to-r from-indigo-400 to-sky-400"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          />
          <div className="relative grid grid-cols-4">
            {s.milestones.map((m, i) => (
              <motion.div
                key={m.day}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.4 }}
                className="flex flex-col items-center"
              >
                <span className={`h-6 w-6 rounded-full border-4 border-line ${i === 3 ? "bg-green-400" : "bg-indigo-400"}`} />
                <p className="mt-4 text-xs sm:text-sm font-semibold text-brand-copy">{m.day}</p>
                <p className="mt-1 text-sm sm:text-base font-bold">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
