import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";
import PageHeader, { btnPrimary } from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import CTASection from "../../components/CTASection";
import QcSubNav from "../../components/quick-commerce/QcSubNav";
import ServiceCard from "../../components/quick-commerce/ServiceCard";
import { qcServices, qcCrumb } from "../../data/quickCommerce";

export default function QcServices() {
  return (
    <>
      <Helmet>
        <title>Quick Commerce Services | Catalog, Inventory, Ads, Pricing</title>
        <meta
          name="description"
          content="Seven quick commerce services: onboarding, assortment, inventory, pricing, ads, fulfillment and analytics."
        />
      </Helmet>
      <PageHeader
        icon={Zap}
        eyebrow="Services"
        title="Quick commerce"
        highlight="services"
        subtitle="Pick the full stack or only the pieces you need."
        crumbs={[qcCrumb, { label: "Services" }]}
      >
        <Link to="/contact" className={btnPrimary}>
          Talk to an expert <ArrowRight className="w-4 h-4" />
        </Link>
      </PageHeader>
      <QcSubNav />

      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
        <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-2">
          {qcServices.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08}>
              <div id={s.slug} className="h-full scroll-mt-28">
                <ServiceCard item={s} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        headline="Not sure where to start?"
        subtext="We’ll audit your current quick commerce presence and recommend the highest-impact services first."
        primaryCta="Request an Audit"
        primaryLink="/contact"
        secondaryLink="/contact?type=consultation"
      />
    </>
  );
}
