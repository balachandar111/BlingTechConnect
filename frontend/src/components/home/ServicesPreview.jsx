import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { navServices } from "../../data/navigation";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";

export default function ServicesPreview() {
  const items = navServices.filter((s) => s.to !== "/quick-commerce");
  return (
    <section id="services" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Services for the systems behind your brand
            </h2>
            <p className="mt-4 text-lg text-muted">
              From strategy to ERP integration and marketplace growth, our team works alongside yours.
            </p>
          </div>
          <Link
            to="/services"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line px-6 py-3 font-semibold text-foreground transition-colors hover:bg-ink hover:text-white lg:self-auto"
          >
            View all services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <li key={s.to} className="bg-surface">
              <Link to={s.to} className="group flex h-full flex-col p-6 transition-colors hover:bg-mist">
                <span className="grid h-11 w-11 place-items-center rounded-xl theme-dark bg-ink text-white transition-colors group-hover:bg-indigo-600">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-foreground">{s.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent-copy">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
