import { CheckCircle2 } from "lucide-react";
import Icon from "../ui/Icon";
import SpotlightCard from "../ui/SpotlightCard";

/** compact = title + one-liner (hub). Otherwise full detail with bullets. */
export default function ServiceCard({ item, compact = false }) {
  return (
    <SpotlightCard className="h-full rounded-2xl border border-line bg-surface p-7 shadow-sm hover:shadow-lg transition-shadow">
      <span className="grid place-items-center w-12 h-12 rounded-xl bg-linear-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/30">
        <Icon name={item.icon} className="w-6 h-6" />
      </span>
      <h3 className="mt-5 text-xl font-bold text-foreground">{item.title}</h3>
      <p className="mt-2 text-muted leading-relaxed">
        {compact ? item.short : item.description}
      </p>
      {!compact && (
        <ul className="mt-5 space-y-2.5">
          {item.bullets.map((b) => (
            <li key={b} className="flex gap-2.5 text-sm text-foreground">
              <CheckCircle2 className="w-5 h-5 text-status-green shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      )}
    </SpotlightCard>
  );
}
