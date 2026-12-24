import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { MessageCircle, Tags } from "lucide-react";
import PageHeader, { btnPrimary, btnSecondary } from "../../components/ui/PageHeader";
import CTASection from "../../components/CTASection";
import QcSubNav from "../../components/quick-commerce/QcSubNav";
import PricingCards from "../../components/quick-commerce/PricingCards";
import Icon from "../../components/ui/Icon";
import { qcCrumb, qcPrinciples, qcContact } from "../../data/quickCommerce";

export default function QcPricing() {
  return (
    <>
      <Helmet>
        <title>Quick Commerce Pricing | Onboarding, Growth, Full Stack</title>
        <meta name="description" content="Flat-fee quick commerce services. No percentage of GMV, no lock-in, no hidden fees." />
      </Helmet>
      <PageHeader
        icon={Tags}
        eyebrow="Pricing"
        title="Priced"
        highlight="honestly."
        subtitle="No percentage of your GMV. No hidden platform fees. What you see is what you pay."
        crumbs={[qcCrumb, { label: "Pricing" }]}
      >
        <Link to="/contact?type=consultation" className={btnPrimary}>Book a free audit</Link>
        <a href={qcContact.whatsapp} target="_blank" rel="noreferrer" className={btnSecondary}>
          <MessageCircle className="w-4 h-4" /> WhatsApp us now
        </a>
      </PageHeader>
      <QcSubNav />
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-surface">
        <div className="max-w-6xl mx-auto">
          <PricingCards />
          <p className="mt-6 text-center text-sm text-muted">Final scope is quoted after the free audit. GST extra.</p>
        </div>
      </section>
      <section className="py-16 px-5 sm:px-8 lg:px-12 bg-canvas-alt">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl font-bold text-foreground">Four rules we don’t bend</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {qcPrinciples.map((p) => (
              <div key={p.title} className="rounded-2xl border border-line bg-surface p-6">
                <Icon name={p.icon} className="w-6 h-6 text-accent-copy" />
                <h3 className="mt-3 font-bold text-foreground">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        headline="Want an exact number?"
        subtext="Send us your category and the platforms you’re chasing. We’ll quote scope, not guesswork."
        primaryCta="Start a conversation"
        primaryLink="/contact"
        secondaryLink="/contact?type=consultation"
      />
    </>
  );
}
