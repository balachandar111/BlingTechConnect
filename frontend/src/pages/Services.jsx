import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Home } from "lucide-react";
import { services } from "../data/services";
import Icon from "../components/ui/Icon";
import Reveal from "../components/ui/Reveal";
import SpotlightCard from "../components/ui/SpotlightCard";
import CTASection from "../components/CTASection";

// Group each service so visitors can filter by what they're trying to do.
const GROUP_BY_ID = { 1: "strategy", 2: "strategy", 3: "strategy", 4: "tech", 5: "tech", 6: "tech", 7: "growth", 8: "growth" };
const GROUPS = [
  { key: "all", label: "All services" },
  { key: "strategy", label: "Strategy" },
  { key: "tech", label: "Technology" },
  { key: "growth", label: "Marketplace growth" },
];

// The data file uses a different key per service; normalise to one list.
const bulletsOf = (s) =>
  s.servicesInclude || s.outcome || s.focusAreas || s.cloudCapabilities || s.amsScope || [];

const partners = [...new Set(services.flatMap((s) => s.partnerships || []))];

const steps = [
  { title: "Discover", text: "We review your systems, channels and goals with your team." },
  { title: "Plan", text: "You get a clear roadmap with scope, priorities and timelines." },
  { title: "Implement", text: "We build, integrate and launch alongside your people." },
  { title: "Improve", text: "We track results and keep tuning for better performance." },
];

export default function Services() {
  const [group, setGroup] = useState("all");

  const counts = useMemo(() => {
    const c = { all: services.length };
    services.forEach((s) => {
      const g = GROUP_BY_ID[s.id] || "tech";
      c[g] = (c[g] || 0) + 1;
    });
    return c;
  }, []);

  const list = services.filter((s) => group === "all" || (GROUP_BY_ID[s.id] || "tech") === group);

  return (
    <>
      <Helmet>
        <title>Services | Strategy, ERP, Cloud & Marketplace Growth | Bling Tech Connect</title>
        <meta
          name="description"
          content="Brand development, technology gap analysis, business strategy, SAP/ERP integration, cloud services, application management, and quick commerce and e-commerce optimization."
        />
        <link rel="canonical" href="https://blingtechconnect.com/services" />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden bg-mist">
        <div className="absolute inset-0 bg-grid" aria-hidden />
        <div className="absolute -top-32 right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-indigo-300/30 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-24">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted">
            <Link to="/" className="inline-flex items-center gap-1.5 hover:text-accent-copy">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted" />
            <span className="font-medium text-foreground">Services</span>
          </nav>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h1 className="text-[2.5rem] font-extrabold leading-[1.05] text-foreground sm:text-6xl">
                Services that keep your brand growing and your systems running
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                Strategy, integration and marketplace support from the same team that builds your QR, rewards and
                traceability stack.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact?type=consultation"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-signal px-7 py-3.5 font-bold text-ink shadow-lg shadow-signal/30 transition-all hover:-translate-y-0.5 hover:bg-signal-600"
                >
                  Book a consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#all-services"
                  className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-7 py-3.5 font-semibold text-foreground transition-colors hover:bg-ink hover:text-white"
                >
                  Browse services
                </a>
              </div>
            </div>

            <aside className="rounded-[1.75rem] theme-dark bg-ink p-7 text-white">
              <h2 className="text-xl font-bold">Marketplaces we work on</h2>
              <p className="mt-2 text-sm text-muted">
                Catalog, pricing, ads and fulfilment support across quick commerce and e-commerce platforms.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {partners.map((p) => (
                  <li key={p} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium">
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                to="/quick-commerce"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-signal"
              >
                Visit the Quick Commerce hub
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Filterable list */}
      <section id="all-services" className="scroll-mt-24 bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div role="tablist" aria-label="Filter services" className="flex flex-wrap gap-2">
            {GROUPS.map((g) => {
              const active = group === g.key;
              return (
                <button
                  key={g.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(g.key)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "border-ink theme-dark bg-ink text-white"
                      : "border-line bg-surface text-foreground hover:border-line"
                  }`}
                >
                  {g.label}
                  <span className={`ml-2 ${active ? "text-muted" : "text-muted"}`}>{counts[g.key] || 0}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {list.map((s) => (
              <SpotlightCard
                as={Link}
                to={s.path}
                key={s.id}
                className="group flex flex-col rounded-[1.75rem] border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lift lg:p-9"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-white">
                    <Icon name={s.icon} className="h-7 w-7" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold leading-snug text-foreground lg:text-2xl">{s.title}</h2>
                    <p className="mt-1 font-medium text-accent-copy">{s.subtitle}</p>
                  </div>
                </div>

                <p className="mt-5 leading-relaxed text-muted">{s.description}</p>

                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {bulletsOf(s).slice(0, 4).map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-copy" />
                      {b}
                    </li>
                  ))}
                </ul>

                <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-foreground group-hover:text-accent-copy">
                  View service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process: a real sequence, so numbering is meaningful here */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">How an engagement works</h2>
            <p className="mt-4 text-lg text-muted">The same four steps, whatever the service.</p>
          </Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.title} className="rounded-[1.5rem] border border-line bg-surface p-7">
                <span className="font-display text-5xl font-bold text-brand-copy">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-foreground">{st.title}</h3>
                <p className="mt-2 text-muted">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        headline="Not sure which service fits?"
        subtext="Share where your systems or sales are stuck and we’ll recommend where to start."
        primaryCta="Book a consultation"
        secondaryCta="Talk to our team"
        primaryLink="/contact?type=consultation"
        secondaryLink="/contact"
      />
    </>
  );
}
