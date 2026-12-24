import { motion } from "framer-motion";
import { Package, TrendingUp } from "lucide-react";
import Counter from "../ui/Counter";
import { qcOpsMock as m } from "../../data/quickCommerce";

/** Illustrative "operations view" card shown in the hero. */
export default function OpsMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-indigo-200/60 to-sky-200/60 blur-2xl" aria-hidden />
      <div className="relative rounded-3xl border border-line bg-surface p-6 shadow-2xl shadow-indigo-900/10">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
          <span>Illustrative operations view</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-2.5 py-1 text-status-green">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" /> Live
          </span>
        </div>

        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-line bg-canvas-alt p-4">
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-amber-500/10 text-status-amber">
            <Package className="h-7 w-7" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted">Product listing</p>
            <p className="truncate font-bold text-foreground">{m.product}</p>
            <p className="text-sm text-muted">{m.variant}</p>
          </div>
          <span className="text-lg font-extrabold text-foreground">{m.price}</span>
        </div>

        <div className="mt-4 rounded-2xl bg-linear-to-br from-indigo-600 to-blue-600 p-5 text-white">
          <p className="text-sm text-white">Total sales</p>
          <p className="mt-1 text-3xl font-extrabold">{m.sales}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-white">
            <TrendingUp className="h-4 w-4" /> <Counter to={22} prefix="↑ " suffix="%" />
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {[["Orders", m.orders], ["GMV", m.gmv], ["Avg. go-live", m.golive]].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line p-3">
              <p className="text-[0.7rem] text-muted">{k}</p>
              <p className="mt-0.5 text-sm font-bold text-foreground">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
