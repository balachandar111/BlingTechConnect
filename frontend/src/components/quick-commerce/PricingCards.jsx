import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Reveal from "../ui/Reveal";
import { qcPricing } from "../../data/quickCommerce";

export default function PricingCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3 items-stretch">
      {qcPricing.map((p, i) => (
        <Reveal key={p.name} delay={i * 0.08}>
          <div
            className={`relative h-full rounded-3xl p-8 border shadow-sm ${
              p.popular
                ? "theme-dark bg-ink text-white border-line shadow-xl"
                : "bg-surface text-foreground border-line"
            }`}
          >
            {p.popular && (
              <span className="absolute -top-3 left-8 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-on-accent">
                Most picked
              </span>
            )}
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="mt-4 text-4xl font-extrabold">{p.price}</p>
            <p className={`mt-1 text-sm ${p.popular ? "text-muted" : "text-muted"}`}>{p.unit}</p>
            <ul className="mt-6 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm">
                  <CheckCircle2 className={`h-5 w-5 shrink-0 ${p.popular ? "text-green-400" : "text-status-green"}`} />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className={`mt-8 block rounded-xl px-6 py-3 text-center font-semibold transition-colors ${
                p.popular ? "bg-surface text-foreground hover:bg-surface-2" : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              Get started
            </Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
