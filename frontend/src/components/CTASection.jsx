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
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-700 text-white">
      <div className="absolute inset-0 bg-dots opacity-20" aria-hidden />
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-blob" aria-hidden />
      <div className="absolute -bottom-32 -right-16 w-[28rem] h-[28rem] rounded-full bg-purple-400/20 blur-3xl animate-blob animation-delay-2000" aria-hidden />

      <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            {headline}
          </h2>
          <p className="mt-6 text-lg md:text-xl text-indigo-100 leading-relaxed max-w-3xl mx-auto">
            {subtext}
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={primaryLink}
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-700 shadow-2xl shadow-indigo-950/30 hover:-translate-y-0.5 hover:bg-indigo-50 transition-all"
          >
            {primaryCta}
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to={secondaryLink}
            className="group inline-flex items-center gap-2 rounded-xl border-2 border-white/70 px-8 py-4 text-lg font-semibold text-white hover:bg-white/15 hover:border-white transition-all"
          >
            <CalendarCheck className="w-5 h-5" />
            {secondaryCta}
          </Link>
        </Reveal>

        <p className="mt-8 text-sm text-indigo-100/80">
          Talk to our team — we’ll map the platform to your brand.
        </p>
      </div>
    </section>
  );
}
