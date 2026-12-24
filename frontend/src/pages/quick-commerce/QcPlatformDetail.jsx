import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";
import PageHeader, { btnPrimary } from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import CTASection from "../../components/CTASection";
import PlatformLogo from "../../components/quick-commerce/PlatformLogo";
import QcSubNav from "../../components/quick-commerce/QcSubNav";
import ServiceCard from "../../components/quick-commerce/ServiceCard";
import ProcessSteps from "../../components/quick-commerce/ProcessSteps";
import { qcPlatforms, qcServices, qcCrumb } from "../../data/quickCommerce";

export default function QcPlatformDetail() {
  const { slug } = useParams();
  const platform = qcPlatforms.find((p) => p.slug === slug);
  if (!platform) return <Navigate to="/quick-commerce/platforms" replace />;

  const others = qcPlatforms.filter((p) => p.slug !== slug);

  return (
    <>
      <Helmet>
        <title>{`${platform.name} Growth & Optimization Services`}</title>
        <meta name="description" content={`${platform.tagline} ${platform.overview}`} />
      </Helmet>
      <PageHeader
        icon={Zap}
        eyebrow={platform.name}
        title={`${platform.name}`}
        highlight="optimization"
        subtitle={platform.tagline}
        crumbs={[qcCrumb, { label: "Platforms", to: "/quick-commerce/platforms" }, { label: platform.name }]}
      >
        <Link to="/contact" className={btnPrimary}>
          Grow on {platform.name} <ArrowRight className="w-4 h-4" />
        </Link>
      </PageHeader>
      <QcSubNav />

      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-surface">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_240px] gap-10 items-center">
          <Reveal>
            <p className="text-xl leading-relaxed text-foreground">{platform.overview}</p>
            <h3 className="mt-8 font-bold text-foreground">Where we focus</h3>
            <ul className="mt-4 space-y-2.5">
              {platform.focus.map((f) => (
                <li key={f} className="flex gap-3 text-foreground">
                  <span className="mt-2 h-2 w-2 rounded-full bg-indigo-600 shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid place-items-center rounded-3xl bg-canvas-alt border border-line p-10">
              <PlatformLogo platform={platform} className="h-20" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-canvas-alt">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Services for <span className="gradient-text">{platform.name}</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {qcServices.slice(0, 6).map((s) => (
              <ServiceCard key={s.slug} item={s} compact />
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps bg="bg-surface" />

      <section className="py-16 px-5 bg-canvas-alt text-center">
        <p className="text-muted mb-4">Also see</p>
        <div className="flex justify-center gap-4 flex-wrap">
          {others.map((o) => (
            <Link
              key={o.slug}
              to={`/quick-commerce/platforms/${o.slug}`}
              className="rounded-xl border border-line bg-surface px-6 py-3 font-semibold text-foreground hover:border-indigo-300 hover:text-accent-copy"
            >
              {o.name}
            </Link>
          ))}
        </div>
      </section>

      <CTASection
        headline={`Ready to scale on ${platform.name}?`}
        subtext="Tell us about your catalog and goals. We’ll come back with a practical plan."
        primaryCta="Get Started"
        primaryLink="/contact"
        secondaryLink="/contact?type=consultation"
      />
    </>
  );
}
