import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Icon from "./ui/Icon";
import SpotlightCard from "./ui/SpotlightCard";

export default function SolutionCard({ title, subtitle, description, icon, path }) {
  return (
    <SpotlightCard
      as={Link}
      to={path}
      className="group block h-full rounded-2xl border border-line bg-surface p-6 md:p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-line hover:shadow-lift"
    >
      <span className="grid place-items-center w-14 h-14 rounded-xl bg-surface-2 text-accent-copy group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
        <Icon name={icon} fallback="Shield" className="w-7 h-7" strokeWidth={1.8} />
      </span>
      <h3 className="mt-6 text-xl font-bold text-foreground group-hover:text-accent-copy transition-colors">
        {title}
      </h3>
      {subtitle && <p className="mt-1.5 font-medium text-accent-copy">{subtitle}</p>}
      {description && (
        <p className="mt-3 text-muted leading-relaxed line-clamp-3">{description}</p>
      )}
      <span className="mt-6 inline-flex items-center font-semibold text-accent-copy group-hover:text-accent-copy">
        Learn More
        <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1.5" />
      </span>
    </SpotlightCard>
  );
}
