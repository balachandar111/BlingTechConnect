import Icon from "./ui/Icon";

export default function IndustryCard({ title, icon, description }) {
  return (
    <div
      tabIndex={0}
      className="group h-full rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-lift focus-visible:border-brand-400"
    >
      <span className="grid place-items-center w-12 h-12 rounded-2xl bg-surface-2 text-accent-copy group-hover:bg-ink group-hover:text-brand-copy transition-colors duration-300">
        <Icon name={icon} fallback="Building2" className="w-6 h-6" strokeWidth={1.7} />
      </span>
      <h3 className="mt-5 text-lg font-bold leading-snug text-foreground group-hover:text-accent-copy transition-colors">
        {title}
      </h3>
      {description && (
        <p
          className="text-sm text-muted leading-relaxed overflow-hidden transition-all duration-300 max-h-0 opacity-0 mt-0 group-hover:max-h-40 group-hover:opacity-100 group-hover:mt-2 group-focus-visible:max-h-40 group-focus-visible:opacity-100 group-focus-visible:mt-2 [@media(hover:none)]:max-h-40 [@media(hover:none)]:opacity-100 [@media(hover:none)]:mt-2"
        >
          {description}
        </p>
      )}
    </div>
  );
}
