import { Link } from "react-router-dom";
import { ArrowUpRight, Layers, Boxes, Briefcase } from "lucide-react";
import Reveal from "../ui/Reveal";
import { navSolutions, navProducts, navServices } from "../../data/navigation";

const panels = [
  {
    title: "Solutions",
    text: "Protect your brand and understand your customers.",
    to: "/solutions",
    icon: Layers,
    items: navSolutions,
    style: "bg-indigo-700 text-white border-transparent",
    muted: "text-white",
    chip: "bg-white/10 text-white",
  },
  {
    title: "Products",
    text: "Modular tools you can switch on one at a time.",
    to: "/products",
    icon: Boxes,
    items: navProducts,
    style: "bg-surface text-foreground border-line",
    muted: "text-muted",
    chip: "bg-mist text-foreground",
  },
  {
    title: "Services",
    text: "Strategy, platforms and technology support.",
    to: "/services",
    icon: Briefcase,
    items: navServices.filter((s) => s.to !== "/quick-commerce"),
    style: "theme-dark bg-ink text-white border-transparent",
    muted: "text-muted",
    chip: "bg-white/10 text-white",
  },
];

export default function EntryPanels() {
  return (
    <section className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">Start with what you need today</h2>
          <p className="mt-4 text-lg text-muted">
            Three ways into the platform. Pick the one that matches the problem in front of you.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {panels.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <Link
                to={p.to}
                className={`group flex h-full flex-col rounded-[1.75rem] border p-7 transition-transform duration-300 hover:-translate-y-1.5 lg:p-8 ${p.style}`}
              >
                <div className="flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${p.chip}`}>
                    <p.icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-6 w-6 opacity-60 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                </div>
                <h3 className="mt-8 text-3xl font-bold">{p.title}</h3>
                <p className={`mt-2 ${p.muted}`}>{p.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.items.slice(0, 4).map((it) => (
                    <li key={it.to} className={`rounded-full px-3 py-1 text-sm ${p.chip}`}>
                      {it.label}
                    </li>
                  ))}
                  {p.items.length > 4 && (
                    <li className={`rounded-full px-3 py-1 text-sm ${p.chip}`}>+{p.items.length - 4} more</li>
                  )}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
