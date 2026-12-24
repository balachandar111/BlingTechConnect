import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { btnPrimary, btnSecondary } from "../../components/ui/PageHeader";
import SectionHeading from "../../components/ui/SectionHeading";
import Reveal from "../../components/ui/Reveal";
import Counter from "../../components/ui/Counter";
import Icon from "../../components/ui/Icon";
import CTASection from "../../components/CTASection";
import QcSubNav from "../../components/quick-commerce/QcSubNav";
import OpsMockup from "../../components/quick-commerce/OpsMockup";
import LiveMarquee from "../../components/quick-commerce/LiveMarquee";
import DayTimeline from "../../components/quick-commerce/DayTimeline";
import PlatformLogo from "../../components/quick-commerce/PlatformLogo";
import PricingCards from "../../components/quick-commerce/PricingCards";
import Faq from "../../components/quick-commerce/Faq";
import {
  qcHero, qcPillars, qcPlatforms, qcSteps, qcTestimonials,
  qcPrinciples, qcContact,
} from "../../data/quickCommerce";

export default function QuickCommerceHome() {
  return (
    <>
      <Helmet>
        <title>Quick Commerce Agency for D2C Brands | Blinkit, Zepto, Instamart</title>
        <meta
          name="description"
          content="Go live on Blinkit, Zepto, Swiggy Instamart, BigBasket, JioMart and Amazon Fresh. End-to-end onboarding, ads and growth for Indian D2C and FMCG brands."
        />
      </Helmet>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-linear-to-b from-canvas-alt via-surface to-surface">
        <div className="absolute inset-0 bg-grid" aria-hidden />
        <div className="absolute -top-40 -right-32 w-[34rem] h-[34rem] rounded-full bg-indigo-300/30 blur-3xl animate-blob" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-copy shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              {qcHero.eyebrow}
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-foreground">
              {qcHero.title} <span className="gradient-text">{qcHero.title2}</span>
              <span className="block mt-2 text-3xl sm:text-4xl lg:text-5xl text-foreground">{qcHero.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{qcHero.subtitle}</p>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <a href={qcContact.whatsapp} target="_blank" rel="noreferrer" className={btnPrimary}>
                <MessageCircle className="w-5 h-5" /> WhatsApp us now
              </a>
              <Link to="/contact?type=consultation" className={btnSecondary}>
                Book a free audit <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {qcHero.trust.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-status-green" /> {t}
                </li>
              ))}
            </ul>
          </motion.div>

          <OpsMockup />
        </div>
      </section>
      <QcSubNav />

      {/* ============ WHAT WE DO ============ */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="What we do"
            title="Three things."
            highlight="Done properly."
            subtitle="Focused scope. Clear dates. Priced by output, not hours."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {qcPillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.1}>
                <div className="group h-full rounded-3xl border border-line bg-surface p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-linear-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/30">
                      <Icon name={p.icon} className="w-6 h-6" />
                    </span>
                    <span className="text-4xl font-extrabold text-foreground">{p.n}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-foreground">{p.title}</h3>
                  <p className="mt-3 text-muted leading-relaxed">{p.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.chips.map((c) => (
                      <span key={c} className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-foreground transition-colors group-hover:bg-surface-2 group-hover:text-accent-copy">
                        {c}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 text-sm font-semibold text-accent-copy">{p.tag}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PLATFORMS ============ */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-canvas-alt">
        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="Platforms we cover" title="Where your buyers" highlight="already are." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {qcPlatforms.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <Link
                  to={`/quick-commerce/platforms/${p.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
                >
                  <div className="flex h-14 items-center">
                    <PlatformLogo platform={p} className="h-10" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-foreground">{p.name}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-muted">{p.blurb}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-copy">
                    Onboarding
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="How it works" title="Four steps." highlight="Clear dates." />
          <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-surface-2 lg:block" aria-hidden />
            {qcSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className="relative h-full rounded-2xl border border-line bg-surface p-6 shadow-sm">
                  <span className="relative grid h-12 w-12 place-items-center rounded-full bg-indigo-600 text-sm font-bold text-white ring-8 ring-white">
                    {s.n}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LIVE NOW ============ */}
      <section className="py-16 bg-canvas-alt">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Live now" title="Real brands." highlight="Real movement." />
        </div>
        <LiveMarquee />
        <p className="mt-6 text-center text-xs text-muted">
          Illustrative snapshot, not verified client performance data.
        </p>
      </section>

      <DayTimeline />

      {/* ============ TESTIMONIALS ============ */}
      {qcTestimonials.length > 0 && (
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
          <div className="max-w-5xl mx-auto">
            <SectionHeading eyebrow="What clients say" title="Real words from" highlight="real founders." />
            <div className="grid gap-6 md:grid-cols-2">
              {qcTestimonials.map((t, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <figure className="relative h-full rounded-3xl border border-line bg-canvas-alt p-8">
                    <span className="absolute right-6 top-2 text-7xl font-serif text-brand-copy" aria-hidden>“</span>
                    {t.sample && (
                      <span className="mb-3 inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-status-amber">
                        Sample, replace before launch
                      </span>
                    )}
                    <blockquote className="text-lg leading-relaxed text-foreground">{t.quote}</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-indigo-600 font-bold text-white">
                        {t.role[0]}
                      </span>
                      <span className="text-sm font-medium text-muted">{t.role}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ PRICING ============ */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Pricing"
            title="Priced"
            highlight="honestly."
            subtitle="No percentage of your GMV. No hidden platform fees. Final scope is quoted after the free audit."
          />
          <PricingCards />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {qcPrinciples.map((p) => (
              <div key={p.title} className="rounded-2xl border border-line bg-canvas-alt p-5">
                <Icon name={p.icon} className="w-6 h-6 text-accent-copy" />
                <h4 className="mt-3 font-bold text-foreground">{p.title}</h4>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      {/* ============ FINAL CTA ============ */}
      <CTASection
        headline="Ready to go live?"
        subtext="Tell us your brand, category and target platform. We’ll explain what is required, then help you get live."
        primaryCta="Book a free audit"
        primaryLink="/contact?type=consultation"
        secondaryCta="Talk to us"
        secondaryLink="/contact"
      />
      <div className="bg-indigo-700 pb-8 text-center text-sm text-brand-copy">
        No long-term contracts · Cancel anytime · Quick response
      </div>
    </>
  );
}
