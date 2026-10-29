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
    <section id="results" className="relative py-20 lg:py-28 bg-slate-900 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[50rem] h-[28rem] rounded-full bg-indigo-600/30 blur-3xl" aria-hidden />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Real Results"
          title="Proven"
          highlight="Results"
          subtitle="Real brands, real impact — see how our QR-powered solutions deliver measurable growth."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article className="h-full rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-8 lg:p-10 transition-colors hover:bg-white/[0.07] hover:border-indigo-400/40">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl lg:text-2xl font-bold text-white">{c.title}</h3>
                  <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-200">
                    <TrendingUp className="w-3.5 h-3.5" /> {c.tag}
                  </span>
                </div>

                <dl className="mt-8 divide-y divide-white/10">
                  {c.stats.map((s) => {
                    const p = parse(s);
                    return (
                      <div key={s} className="flex items-center gap-5 py-4">
                        {p.n !== null && (
                          <dt className="w-28 shrink-0 text-4xl lg:text-5xl font-bold tabular-nums bg-gradient-to-r from-indigo-300 to-blue-300 bg-clip-text text-transparent">
                            <Counter to={p.n} suffix={p.suffix} />
                          </dt>
                        )}
                        <dd className="text-indigo-100 leading-snug">{p.label}</dd>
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
