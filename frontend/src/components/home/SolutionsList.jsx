import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { solutions } from "../../data/solutions";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";

/** Sticky intro on the left, one clear row per solution on the right. */
export default function SolutionsList() {
  return (
    <section id="solutions" className="bg-mist py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Protect the product. Understand the buyer.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Secure your supply chain, prove authenticity and turn every scan into first-party data you own.
            </p>
            <Link
              to="/solutions"
              className="group mt-8 inline-flex items-center gap-2 rounded-full theme-dark bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              See all solutions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <ul className="divide-y divide-line overflow-hidden rounded-[1.75rem] border border-line bg-surface">
          {solutions.map((s) => (
            <li key={s.id}>
              <Link
                to={s.path}
                className="group flex items-start gap-5 p-6 transition-colors hover:bg-surface-2/60 sm:p-7"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-surface-2 text-accent-copy transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon name={s.icon} fallback="Shield" className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold leading-snug text-foreground sm:text-xl">{s.title}</h3>
                  <p className="mt-1 text-muted">{s.subtitle}</p>
                  {s.benefits?.length > 0 && (
                    <p className="mt-3 text-sm text-muted">{s.benefits.slice(0, 2).join(" · ")}</p>
                  )}
                </div>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-accent-copy" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
