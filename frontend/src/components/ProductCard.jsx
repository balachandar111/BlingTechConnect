import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Icon from "./ui/Icon";
import SpotlightCard from "./ui/SpotlightCard";

export default function ProductCard({
  title,
  subtitle,
  description,
  icon,
  bestFor = [],
  cta = "Learn More",
  path,
}) {
  return (
    <SpotlightCard
      as={Link}
      to={path}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-lift"
    >
      <span className="grid place-items-center w-14 h-14 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
        <Icon name={icon} fallback="Package" className="w-7 h-7" strokeWidth={1.8} />
      </span>

      <h3 className="mt-6 text-xl font-bold leading-snug text-slate-900 group-hover:text-indigo-700 transition-colors">
        {title}
      </h3>
      {subtitle && <p className="mt-1.5 font-medium text-indigo-600">{subtitle}</p>}
      {description && (
        <p className="mt-3 text-slate-600 leading-relaxed line-clamp-3">{description}</p>
      )}

      {bestFor?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {bestFor.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {t}
            </span>
          ))}
        </div>
      )}

      <span className="mt-auto pt-6 inline-flex items-center font-semibold text-indigo-600 group-hover:text-indigo-800">
        {cta}
        <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1.5" />
      </span>
    </SpotlightCard>
  );
}
