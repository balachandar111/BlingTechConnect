import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Boxes,
  ShieldCheck,
  BarChart3,
  Plug,
  ArrowRight,
  QrCode,
  Nfc,
  Fingerprint,
  Link2,
  Radio,
  MessageSquare,
  Globe,
  Smartphone,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import CTASection from "../components/CTASection";
import PageHeader, { btnPrimary, btnSecondary } from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { products } from "../data/products";

const pillars = [
  { icon: ShieldCheck, title: "Authentication", text: "Verify product authenticity" },
  { icon: BarChart3, title: "Analytics", text: "Gain actionable insights" },
  { icon: Plug, title: "API", text: "Easy integration" },
];

const methods = [
  { icon: QrCode, label: "QR Code" },
  { icon: Nfc, label: "NFC" },
  { icon: Fingerprint, label: "Hologram" },
  { icon: Link2, label: "Blockchain" },
  { icon: Radio, label: "RFID" },
  { icon: MessageSquare, label: "SMS" },
  { icon: Globe, label: "Web Portal" },
  { icon: Smartphone, label: "Mobile App" },
];

export default function Products() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        icon={Boxes}
        eyebrow="Product Suite"
        title="Our Product"
        highlight="Suite"
        subtitle="Integrated solutions for complete brand protection and product verification."
        crumbs={[{ label: "Products" }]}
      >
        <a href="#products" className={btnPrimary}>
          Browse Products
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </a>
        <Link to="/contact" className={btnSecondary}>
          Talk to Sales
        </Link>
      </PageHeader>

      {/* Products grid */}
      <section id="products" className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="What we offer"
            title="Everything you need to"
            highlight="protect & grow"
            subtitle="Pick a single product or combine them into one connected platform."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 0.07} className="h-full">
                <ProductCard {...product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Integration */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="One ecosystem"
            title="Seamless"
            highlight="Integration"
            subtitle="All our products work together to provide a unified brand protection ecosystem. Integrate one component or build a complete solution tailored to your needs."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-indigo-200">
                  <span className="mx-auto grid place-items-center w-14 h-14 rounded-xl bg-indigo-50 text-indigo-600">
                    <p.icon className="w-7 h-7" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-1.5 text-slate-600">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Verification methods */}
      <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Flexible by design"
            title="Verification"
            highlight="Methods"
            subtitle="Choose the technology that fits your product and your customers."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {methods.map((m, i) => (
              <Reveal key={m.label} delay={(i % 4) * 0.06}>
                <div className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lift">
                  <span className="grid place-items-center w-10 h-10 shrink-0 rounded-lg bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                    <m.icon className="w-5 h-5" />
                  </span>
                  <span className="font-semibold text-slate-900">{m.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to Implement BlingTech?"
        subtext="Choose the products that fit your brand protection needs and get started today"
        primaryCta="Request a Demo"
        primaryLink="/contact"
      />
    </div>
  );
}
