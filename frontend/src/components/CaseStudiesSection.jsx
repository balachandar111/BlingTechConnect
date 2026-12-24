import { TrendingUp } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Counter from "./ui/Counter";
import Reveal from "./ui/Reveal";

const caseStudies = [
  {
    title: "Tea Brand & Restock Campaign",
    tag: "FMCG · Restock",
    stats: [
      "20% uplift in repeat orders within 30 days",
      "35% scan participation rate",
      "45% conversion on WhatsApp restock alerts",
    ],
  },
  {
    title: "Regional FMCG + Scratch Rewards",
    tag: "FMCG · Rewards",
    stats: [
      "18% incremental purchase lift from scratch coupons",
      "12% new customer acquisition via referrals",
    ],
  },
];

// "20% uplift in…" -> { n: 20, suffix: "%", label: "uplift in…" }
const parse = (s) => {
  const m = s.match(/^(\d+)(%?)\s+(.*)$/);
  return m ? { n: +m[1], suffix: m[2], label: m[3] } : { n: null, label: s };
};

export default function CaseStudiesSection() {
  return (
    <section id="results" className="relative py-20 lg:py-28 bg-ink-glow overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Real Results"
          title="Proven"
          highlight="Results"
          subtitle="Real brands, real impact — see how our QR-powered solutions deliver measurable growth."
        />

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article className="h-full rounded-[2rem] glass p-7 lg:p-9 transition-colors hover:bg-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl lg:text-2xl font-bold text-white">{c.title}</h3>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold-300/10 px-3 py-1 text-xs font-semibold text-gold-300">
                    <TrendingUp className="w-3.5 h-3.5" /> {c.tag}
                  </span>
                </div>

                <dl className={`mt-8 grid gap-4 ${c.stats.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                  {c.stats.map((s) => {
                    const p = parse(s);
                    return (
                      <div key={s} className="rounded-2xl bg-black/25 border border-white/5 p-5">
                        {p.n !== null && (
                          <dt className="font-display text-5xl font-bold tabular-nums gradient-text-glow">
                            <Counter to={p.n} suffix={p.suffix} />
                          </dt>
                        )}
                        <dd className="mt-3 text-sm leading-snug text-muted">{p.label}</dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
