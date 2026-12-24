import { Link } from "react-router-dom";
import { ArrowRight, Check, QrCode } from "lucide-react";
import Reveal from "./ui/Reveal";

const points = [
  "Smart traceability — dynamic track & trace across every batch and box",
  "Authenticity verification — tamper-evident QR codes customers verify instantly",
  "Customer retention — reward-driven engagement that brings buyers back",
];

export default function AboutUsSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-canvas-alt">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[0.95fr_1.05fr] gap-14 lg:gap-20 items-center">
        {/* Image */}
        <Reveal x={-30} y={0} className="relative order-1">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-brand-400/25 to-blue-500/10 blur-2xl" aria-hidden />
          <div className="group relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/20 ring-1 ring-line">
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1400"
              alt="Bling Tech Connect team working on innovative QR solutions"
              loading="lazy"
              className="w-full h-[26rem] lg:h-[34rem] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl glass px-5 py-4">
              <p className="font-display text-base font-semibold text-white">
                “Every product has a story — and customers should be a part of it.”
              </p>
            </div>
          </div>
          <div className="absolute -top-5 -right-3 sm:-right-6 grid place-items-center w-20 h-20 rounded-3xl theme-dark bg-ink text-gold-300 shadow-xl ring-1 ring-white/10 animate-float">
            <QrCode className="w-9 h-9" strokeWidth={1.5} />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-accent-copy">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> About us
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[2.9rem] font-bold leading-[1.1] text-foreground">
              About <span className="gradient-text">Bling Tech Connect</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                At Bling Tech Connect, we empower brands with a powerful
                ecosystem that blends smart product traceability, authenticity
                verification, and customer retention tools — all through
                innovative QR-based solutions.
              </p>
              <p>
                From dynamic track &amp; trace systems to reward-driven customer
                engagement, we enable brands to unlock deeper insights, stronger
                loyalty, and measurable sales growth.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-8 space-y-3.5">
              {points.map((p) => {
                const [head, ...rest] = p.split(" — ");
                return (
                  <li key={p} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid place-items-center w-6 h-6 shrink-0 rounded-full bg-brand-500 text-white">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-muted leading-snug">
                      <strong className="font-semibold text-foreground">{head}</strong> — {rest.join(" — ")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="group btn btn-ink">
              Talk to our team
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/solutions" className="btn btn-outline">
              See our solutions
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
