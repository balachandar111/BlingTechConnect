import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import CTASection from "../../components/CTASection";
import PlatformLogo from "../../components/quick-commerce/PlatformLogo";
import QcSubNav from "../../components/quick-commerce/QcSubNav";
import { qcPlatforms, qcCrumb } from "../../data/quickCommerce";

export default function QcPlatforms() {
  return (
    <>
      <Helmet>
        <title>Quick Commerce Platforms | Blinkit, Zepto, Swiggy Instamart</title>
        <meta name="description" content="Platform-specific growth playbooks for Blinkit, Zepto and Swiggy Instamart." />
      </Helmet>
      <PageHeader
        icon={Zap}
        eyebrow="Platforms"
        title="Platform-specific"
        highlight="growth playbooks"
        subtitle="Each platform rewards different things. We tune your strategy to each one."
        crumbs={[qcCrumb, { label: "Platforms" }]}
      />
      <QcSubNav />

      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
        <div className="max-w-6xl mx-auto space-y-8">
          {qcPlatforms.map((p) => (
            <Reveal key={p.slug} delay={0.05}>
              <div className="grid md:grid-cols-[220px_1fr] gap-8 rounded-3xl border border-line bg-surface p-8 shadow-sm">
                <div className="flex md:flex-col items-center justify-center gap-4 rounded-2xl bg-canvas-alt p-6">
                  <PlatformLogo platform={p} className="h-14" />
                  <span className="font-bold text-foreground">{p.name}</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{p.tagline}</h2>
                  <p className="mt-3 text-muted leading-relaxed">{p.overview}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                    {p.focus.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="w-5 h-5 text-status-green shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/quick-commerce/platforms/${p.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent-copy hover:text-accent-copy"
                  >
                    {p.name} playbook <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        headline="Launching on more than one platform?"
        subtext="Manage Blinkit, Zepto and Instamart through one team and one dashboard."
        primaryCta="Get Started"
        primaryLink="/contact"
        secondaryLink="/contact?type=consultation"
      />
    </>
  );
}
