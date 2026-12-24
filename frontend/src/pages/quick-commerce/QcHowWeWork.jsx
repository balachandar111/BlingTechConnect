import { Helmet } from "react-helmet-async";
import { Zap } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import SectionHeading from "../../components/ui/SectionHeading";
import Reveal from "../../components/ui/Reveal";
import Icon from "../../components/ui/Icon";
import CTASection from "../../components/CTASection";
import QcSubNav from "../../components/quick-commerce/QcSubNav";
import ProcessSteps from "../../components/quick-commerce/ProcessSteps";
import Faq from "../../components/quick-commerce/Faq";
import { qcEngagement, qcCrumb } from "../../data/quickCommerce";

export default function QcHowWeWork() {
  return (
    <>
      <Helmet>
        <title>How We Work | Quick Commerce Engagement Models</title>
        <meta name="description" content="Our five-step quick commerce process and flexible engagement models." />
      </Helmet>
      <PageHeader
        icon={Zap}
        eyebrow="How We Work"
        title="A clear process,"
        highlight="flexible engagement"
        subtitle="Know exactly what happens, when, and how you can work with us."
        crumbs={[qcCrumb, { label: "How We Work" }]}
      />
      <QcSubNav />

      <ProcessSteps bg="bg-surface" />

      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-canvas-alt">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="Engagement" title="Choose how we" highlight="work together" />
          <div className="grid gap-6 md:grid-cols-3">
            {qcEngagement.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-surface border border-line p-8 shadow-sm">
                  <span className="grid place-items-center w-12 h-12 rounded-xl bg-surface-2 text-accent-copy">
                    <Icon name={e.icon} className="w-6 h-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-foreground">{e.title}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq />

      <CTASection
        headline="Let’s plan your quick commerce growth"
        subtext="Book a free consultation and get a clear, practical roadmap."
        primaryCta="Get Started"
        primaryLink="/contact"
        secondaryLink="/contact?type=consultation"
      />
    </>
  );
}
