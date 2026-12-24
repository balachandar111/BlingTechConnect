import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck } from "lucide-react";
import Reveal from "./ui/Reveal";

export default function CTASection({
  headline = "Ready to Revolutionize Your Brand’s Trust, Traceability & Loyalty?",
  subtext = "Secure your supply chain, engage customers directly via QR, and unlock measurable growth with our advanced QR-based product intelligence platform.",
  primaryCta = "Get a Demo",
  secondaryCta = "Book Free Consultation",
  primaryLink = "/contact?type=demo",
  secondaryLink = "/contact?type=consultation",
}) {
  return (
    <section className="bg-surface px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-ink-glow text-white shadow-2xl shadow-ink/25">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden />
        <div className="absolute -bottom-32 -right-10 w-[26rem] h-[26rem] rounded-full bg-gold-300/10 blur-3xl animate-blob" aria-hidden />

        <div className="relative px-6 py-16 md:px-16 md:py-24 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-brand-copy">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
              Let’s talk
            </span>
            <h2 className="mt-6 text-3xl sm:text-4xl md:text-[3.2rem] font-bold leading-[1.08] tracking-tight max-w-3xl mx-auto">
              {headline}
            </h2>
            <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
              {subtext}
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={primaryLink} className="group btn btn-mint !px-8 !py-4 !text-base">
              {primaryCta}
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to={secondaryLink} className="btn btn-outline-dark !px-8 !py-4 !text-base">
              <CalendarCheck className="w-5 h-5" />
              {secondaryCta}
            </Link>
          </Reveal>

          <p className="mt-8 text-sm text-muted">
            Talk to our team — we’ll map the platform to your brand.
          </p>
        </div>
      </div>
    </section>
  );
}
