import { Mail, Phone, MapPin, ArrowRight, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";
import { navSolutions, navProducts, navServices } from "../data/navigation";

import logoLight from "/assets/logo_light.png";

const linkCls =
  "group inline-flex items-center gap-1 text-[0.92rem] text-muted hover:text-white transition-colors";

function Column({ title, items }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-copy">{title}</h4>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it.to}>
            <Link to={it.to} className={linkCls}>
              <span className="relative">
                {it.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-300 transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative theme-dark bg-ink text-muted overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-300/50 to-transparent" />
      <div className="absolute -top-48 right-0 w-[34rem] h-[34rem] rounded-full bg-brand-600/15 blur-3xl" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        {/* top band */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 rounded-3xl glass px-7 py-7 lg:px-10">
          <div>
            <p className="font-display text-2xl lg:text-3xl font-bold text-white leading-tight">
              Building trust, traceability &amp; loyalty —{" "}
              <span className="gradient-text-glow">one QR scan at a time.</span>
            </p>
          </div>
          <Link to="/contact?type=demo" className="group btn btn-mint shrink-0 self-start lg:self-auto">
            Talk to our team
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" aria-label="Bling Tech Connect – Home" className="inline-block">
              <img src={logoLight} alt="Bling Tech Connect" width={100} height={40} className="h-10 w-auto" />
            </Link>
            <p className="font-semibold text-white">Bling Tech Connect OPC Pvt Ltd</p>
            <p className="text-sm leading-relaxed text-muted max-w-xs">
              Empowering brands with QR-based traceability, anti-counterfeiting,
              and meaningful customer engagement.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/bling_reward/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid place-items-center w-10 h-10 rounded-full border border-white/10 text-muted hover:text-ink hover:bg-brand-300 hover:border-transparent transition-all"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/bling-tech-connect-pvt-ltd/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid place-items-center w-10 h-10 rounded-full border border-white/10 text-muted hover:text-ink hover:bg-brand-300 hover:border-transparent transition-all"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>

          <Column title="Solutions" items={navSolutions} />
          <Column title="Products" items={[{ label: "All Products", to: "/products" }, ...navProducts]} />
          <Column title="Services" items={navServices} />

          {/* Company + contact */}
          <div className="space-y-8">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-copy">Company</h4>
              <ul className="mt-5 space-y-3">
                {[
                  ["/industries", "Industries"],
                  ["/careers", "Careers"],
                  ["/contact", "Contact Us"],
                  ["/privacy", "Privacy Policy"],
                  ["/terms", "Terms of Service"],
                  ["/refund", "Refund Policy"],
                ].map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className={linkCls}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-copy shrink-0" />
                <a href="mailto:support@blingreward.com" className="hover:text-white transition-colors break-all">
                  support@blingreward.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-copy shrink-0" />
                <a href="tel:+917871190213" className="hover:text-white transition-colors">+91 7871190213</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-copy mt-0.5 shrink-0" />
                <span className="text-muted leading-relaxed">
                  Awfis Olympia Crystal, 11-14, Thiru Vi Ka Industrial Estate, Saidapet, Chennai – 600 032, Tamil Nadu, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
          <p>© {year} Bling Tech Connect OPC Pvt Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/refund" className="hover:text-white transition-colors">Refunds</Link>
            <a href="#main" className="inline-flex items-center gap-1 text-muted hover:text-white transition-colors">
              Top <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
