import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import IndustryCard from "./IndustryCard";
import { industries } from "../data/industries";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const INITIAL = 8;

export default function IndustriesSection() {
  const [all, setAll] = useState(false);
  const list = useMemo(() => (all ? industries : industries.slice(0, INITIAL)), [all]);

  return (
    <section id="industries" className="py-20 lg:py-28 bg-canvas-alt">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Industries We"
          highlight="Empower"
          subtitle="Delivering QR-based traceability, anti-counterfeiting, and engagement solutions across high-value sectors."
        />

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence>
            {list.map((ind, i) => (
              <motion.div
                layout
                key={ind.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              >
                <IndustryCard {...ind} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {industries.length > INITIAL && (
            <button
              onClick={() => setAll((v) => !v)}
              className="btn btn-outline"
            >
              {all ? "Show fewer" : `Show all ${industries.length} industries`}
            </button>
          )}
          <Link
            to="/industries"
            className="group btn btn-ink"
          >
            Industry details
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
