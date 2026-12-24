import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

/**
 * Shared dark banner for inner pages (Products, Solutions, Industries, Contact…).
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
    <section className="relative overflow-hidden bg-ink-glow text-white">
      <div className="absolute inset-0 bg-grid-dark" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-300/40 to-transparent" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-16 md:pt-10 md:pb-20 lg:pb-24">
        {/* breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className={`flex flex-wrap items-center gap-1.5 text-sm text-muted ${center ? "justify-center" : ""}`}
        >
          <Link to="/" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-muted" />
              {c.to ? (
                <Link to={c.to} className="hover:text-white transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className="font-medium text-foreground">{c.label}</span>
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
            <span className="inline-flex items-center gap-2.5 rounded-full glass pl-3 pr-4 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-brand-copy">
              {Icon && <Icon className="w-4 h-4" />}
              {eyebrow}
            </span>
          )}

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.6rem] font-bold leading-[1.05] text-white">
            {title} {highlight && <span className="gradient-text-glow">{highlight}</span>}
          </h1>

          {subtitle && (
            <p className={`mt-6 text-lg sm:text-xl leading-relaxed text-muted ${center ? "mx-auto" : ""} max-w-2xl`}>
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

/* Button styles for PageHeader children (the banner is dark) */
export const btnPrimary = "group btn btn-mint";
export const btnSecondary = "btn btn-outline-dark";
