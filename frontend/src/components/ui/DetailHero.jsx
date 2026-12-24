import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * Dark split hero used by Product / Solution / Service detail pages.
 * Accepts the same props as the old heroes (the colour props are ignored
 * because the theme now comes from the design tokens).
 */
export default function DetailHero({
  icon: Icon,
  badge,
  title,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  primaryLink = "/contact",
  secondaryLink,
}) {
  const isHash = (l) => typeof l === "string" && l.startsWith("#");
  return (
    <section className="relative overflow-hidden bg-ink-glow text-white">
      <div className="absolute inset-0 bg-grid-dark" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20 lg:py-24">
        <div className={`grid gap-12 lg:gap-16 items-center ${image ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            {badge && (
              <span className="inline-flex items-center gap-2.5 mb-6 rounded-full glass pl-3.5 pr-4 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-brand-copy">
                {Icon && <Icon className="w-4 h-4" />}
                {badge}
              </span>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.06] mb-6 text-white">
              {title}
            </h1>

            <p className="text-lg md:text-xl text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {primaryCta &&
                (isHash(primaryLink) ? (
                  <a href={primaryLink} className="group btn btn-mint">
                    {primaryCta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                ) : (
                  <Link to={primaryLink} className="group btn btn-mint">
                    {primaryCta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              {secondaryCta &&
                (isHash(secondaryLink) || !secondaryLink ? (
                  <a href={secondaryLink} className="btn btn-outline-dark">
                    {secondaryCta}
                  </a>
                ) : (
                  <Link to={secondaryLink} className="btn btn-outline-dark">
                    {secondaryCta}
                  </Link>
                ))}
            </div>
          </motion.div>

          {image && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="absolute -inset-6 rounded-[2.5rem] bg-brand-500/20 blur-3xl" aria-hidden />
              <div className="relative w-full max-w-md lg:max-w-lg rounded-3xl bg-surface p-4 sm:p-5 shadow-glow ring-1 ring-white/20">
                <img src={image} alt={title} className="w-full max-h-[28rem] object-contain" />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
