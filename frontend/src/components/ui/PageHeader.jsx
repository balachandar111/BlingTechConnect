import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

/**
 * Shared banner for inner pages (Products, Solutions, Industries, Contact…).
 * <PageHeader icon={X} eyebrow="…" title="Our" highlight="Products" subtitle="…">
 *   {optional CTA buttons}
 * </PageHeader>
 */
export default function PageHeader({
  icon: Icon,
  eyebrow,
  title,
  highlight,
  subtitle,
  crumbs = [],
  align = "center",
  children,
}) {
  const center = align === "center";
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-white border-b border-slate-200/70">
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <div
        className="absolute -top-40 -right-32 w-[34rem] h-[34rem] rounded-full bg-indigo-300/30 blur-3xl animate-blob"
        aria-hidden
      />
      <div
        className="absolute top-24 -left-40 w-[26rem] h-[26rem] rounded-full bg-sky-300/25 blur-3xl animate-blob animation-delay-2000"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-16 md:pt-12 md:pb-20 lg:pb-24">
        {/* breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className={`flex items-center gap-1.5 text-sm text-slate-500 ${center ? "justify-center" : ""}`}
        >
          <Link to="/" className="inline-flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              {c.to ? (
                <Link to={c.to} className="hover:text-indigo-600 transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className="font-medium text-slate-700">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}
        >
          {eyebrow && (
            <span className="inline-flex items-center gap-2.5 rounded-full border border-indigo-100 bg-white/90 backdrop-blur pl-3 pr-4 py-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-indigo-700 shadow-sm">
              {Icon && <Icon className="w-4 h-4" />}
              {eyebrow}
            </span>
          )}

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.07] tracking-[-0.025em] text-slate-900">
            {title} {highlight && <span className="gradient-text">{highlight}</span>}
          </h1>

          {subtitle && (
            <p className={`mt-6 text-lg sm:text-xl leading-relaxed text-slate-600 ${center ? "mx-auto" : ""} max-w-2xl`}>
              {subtitle}
            </p>
          )}

          {children && (
            <div className={`mt-9 flex flex-col sm:flex-row gap-4 ${center ? "justify-center" : ""}`}>
              {children}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* Re-usable button styles for PageHeader children */
export const btnPrimary =
  "group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/30 ring-1 ring-inset ring-white/20 transition-all hover:shadow-xl hover:shadow-indigo-600/40 hover:-translate-y-0.5";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 backdrop-blur px-7 py-3.5 text-base font-semibold text-slate-800 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700";
