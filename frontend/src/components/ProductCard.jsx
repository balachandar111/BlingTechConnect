import { Link } from "react-router-dom";
import { ArrowUpRight, Zap } from "lucide-react";
import Icon from "./ui/Icon";
import SpotlightCard from "./ui/SpotlightCard";

export default function ProductCard({
  title,
  subtitle,
  description,
  icon,
  bestFor = [],
  benefits = [],
  stats,
  number,
  cta = "Learn More",
  path,
}) {
  return (
    <SpotlightCard
      as={Link}
      to={path}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white p-7 sm:p-8 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.06)] hover:border-brand-300 hover:shadow-[0_20px_40px_-12px_rgba(79,124,255,0.20)] transition-all duration-300 hover:-translate-y-2"
    >
      {/* Top accent line on hover */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-600 via-cyan-400 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Ambient gradient glow on hover */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-brand-100/50 via-cyan-100/30 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        aria-hidden
      />

      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between">
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-400 to-cyan-400 blur-sm opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
            <span className="relative grid place-items-center w-14 h-14 rounded-2xl bg-brand-50/90 text-brand-600 border border-brand-200/80 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-cyan-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-500/25 group-hover:scale-105">
              <Icon
                name={icon}
                fallback="Package"
                className="w-7 h-7"
                strokeWidth={1.8}
              />
            </span>
          </div>

          <div className="flex items-center gap-2">
            {stats && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700 shadow-2xs">
                <Zap className="w-3.5 h-3.5 text-brand-600" />
                {stats.value}
              </span>
            )}
            <span className="grid place-items-center w-10 h-10 rounded-full border border-slate-200 text-muted transition-all duration-300 group-hover:border-brand-500 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-cyan-500 group-hover:text-white group-hover:rotate-45 shadow-2xs">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Title & Subtitle */}
        <h3 className="mt-6 text-xl font-bold leading-snug text-foreground group-hover:text-brand-700 transition-colors">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1.5 text-sm font-semibold text-brand-600 leading-snug">
            {subtitle}
          </p>
        )}
        {description && (
          <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3">
            {description}
          </p>
        )}

        {/* Best For Tags */}
        {bestFor?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {bestFor.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full bg-surface-2 border border-brand-200/40 px-3 py-1 text-xs font-medium text-slate-600 transition-colors group-hover:border-brand-200 group-hover:text-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 group-hover:text-brand-700 transition-colors">
          {cta}
          <span className="h-px w-5 bg-current transition-all duration-300 group-hover:w-8" />
        </span>
        {number && (
          <span className="font-display text-2xl font-extrabold text-slate-200 group-hover:text-brand-300 tabular-nums transition-colors">
            {number}
          </span>
        )}
      </div>
    </SpotlightCard>
  );
}
