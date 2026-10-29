import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";
import { navSolutions, navProducts, navServices } from "../data/navigation";

import logoLight from "/assets/logo_light.png";

const linkCls =
  "group inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors";

function Column({ title, items }) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h4>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it.to}>
            <Link to={it.to} className={linkCls}>
              <span className="relative">
                {it.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-indigo-400 transition-all duration-300 group-hover:w-full" />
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
    <footer className="relative bg-slate-950 text-slate-300 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
      <div className="absolute -top-40 right-0 w-[32rem] h-[32rem] rounded-full bg-indigo-700/10 blur-3xl" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" aria-label="Bling Tech Connect – Home" className="inline-block">
              <img src={logoLight} alt="Bling Tech Connect" width={100} height={40} />
            </Link>
            <p className="font-semibold text-white">Bling Tech Connect OPC Pvt Ltd</p>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              Empowering brands with QR-based traceability, anti-counterfeiting,
              and meaningful customer engagement.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/bling_reward/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid place-items-center w-10 h-10 rounded-full border border-white/10 text-slate-400 hover:text-white hover:bg-pink-500/80 hover:border-transparent transition-all"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/bling-tech-connect-pvt-ltd/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid place-items-center w-10 h-10 rounded-full border border-white/10 text-slate-400 hover:text-white hover:bg-indigo-600 hover:border-transparent transition-all"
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
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h4>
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
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href="mailto:support@blingreward.com" className="hover:text-white transition-colors break-all">
                  support@blingreward.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href="tel:+917871190213" className="hover:text-white transition-colors">+91 7871190213</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                <span className="text-slate-400 leading-relaxed">
                  SENATE SPACE (INDIA) PRIVATE LIMITED, No. W-126, 3rd Floor, 3rd
                  Avenue, Anna Nagar, Chennai – 600 040, Tamil Nadu, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500">
          <p>© {year} Bling Tech Connect OPC Pvt Ltd. All rights reserved.</p>
          <p className="text-slate-400">Building trust, traceability, and loyalty — one QR scan at a time.</p>
        </div>
      </div>
    </footer>
  );
}
