import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowRight, Phone } from "lucide-react";
import Icon from "./ui/Icon";
import {
  navSolutions,
  navProducts,
  navServices,
  navIndustries,
} from "../data/navigation";

import logoLight from "/assets/logo-dark.png";

const menus = [
  {
    key: "solutions",
    label: "Solutions",
    items: navSolutions,
    cols: 2,
    footer: { label: "View all solutions", to: "/solutions" },
    prefix: "/solutions",
    promo: { title: "See it live", text: "Scan a real authentication flow with our team.", cta: "Book a demo", to: "/contact?type=demo" },
  },
  {
    key: "products",
    label: "Products",
    items: navProducts,
    cols: 1,
    footer: { label: "View all products", to: "/products" },
    prefix: "/products",
    promo: { title: "Build on Bling", text: "Modular tools — deploy only what you need today.", cta: "Talk to sales", to: "/contact" },
  },
  {
    key: "services",
    label: "Services",
    items: navServices,
    cols: 2,
    prefix: "/services",
  },
  {
    key: "industries",
    label: "Industries",
    prefix: "/industries",
    chips: navIndustries,
    footer: { label: "All industries", to: "/industries" },
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null); // desktop dropdown
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close everything on navigation
  useEffect(() => {
    setOpen(null);
    setMobile(false);
    setMobileSection(null);
  }, [pathname]);

  // lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  // Esc closes menus
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const show = (key) => {
    clearTimeout(closeTimer.current);
    setOpen(key);
  };
  const hide = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  const linkBase =
    "relative px-3.5 py-2 text-[0.92rem] font-medium rounded-full transition-colors";
  const idle = "text-muted hover:text-foreground hover:bg-surface-2";
  const on = "text-foreground bg-surface-2";

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "bg-surface/95 backdrop-blur-xl border-line shadow-[0_8px_30px_rgba(2,6,23,0.35)]"
          : "bg-surface border-line"
      }`}
      style={{ height: "var(--header-h)" }}
    >
      <nav
        aria-label="Main"
        className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
      >
        <Link to="/" className="flex items-center shrink-0" aria-label="Bling Tech Connect – Home">
          <img src={logoLight} alt="Bling Tech Connect" width={100} height={40} className="h-9 w-auto" />
        </Link>

        {/* ---------- Desktop ---------- */}
        <div className="hidden lg:flex items-center gap-0.5">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${linkBase} ${isActive ? on : idle}`}
          >
            Home
          </NavLink>

          {menus.map((m) => {
            const active = pathname.startsWith(m.prefix);
            const isOpen = open === m.key;
            const wide = m.cols === 2;
            return (
              <div
                key={m.key}
                className="relative"
                onMouseEnter={() => show(m.key)}
                onMouseLeave={hide}
                onFocus={() => show(m.key)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) hide();
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpen(isOpen ? null : m.key)}
                  className={`${linkBase} inline-flex items-center gap-1 ${active || isOpen ? on : idle}`}
                >
                  {m.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 ${
                        m.promo ? (wide ? "w-[46rem]" : "w-[36rem]") : wide ? "w-[34rem]" : m.chips ? "w-[26rem]" : "w-[20rem]"
                      }`}
                    >
                      <div className="rounded-3xl bg-surface border border-line shadow-2xl shadow-ink/30 p-2.5 flex gap-2.5">
                        <div className="flex-1 min-w-0">
                          {m.items && (
                            <div className={`grid gap-0.5 ${wide ? "grid-cols-2" : "grid-cols-1"}`}>
                              {m.items.map((it) => (
                                <Link
                                  key={it.to}
                                  to={it.to}
                                  className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-canvas-alt transition-colors"
                                >
                                  <span className="mt-0.5 grid place-items-center w-9 h-9 shrink-0 rounded-xl bg-surface-2 text-accent-copy group-hover:bg-brand-600 group-hover:text-white transition-colors">
                                    <Icon name={it.icon} className="w-[18px] h-[18px]" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-sm font-semibold text-foreground">
                                      {it.label}
                                    </span>
                                    <span className="block text-xs text-muted leading-snug">
                                      {it.desc}
                                    </span>
                                  </span>
                                </Link>
                              ))}
                            </div>
                          )}
                          {m.chips && (
                            <div className="flex flex-wrap gap-2 p-2.5">
                              {m.chips.map((c) => (
                                <Link
                                  key={c.label}
                                  to={c.to}
                                  className="px-3.5 py-1.5 rounded-full border border-line text-sm text-foreground hover:border-brand-300 hover:bg-surface-2 hover:text-accent-copy transition-colors"
                                >
                                  {c.label}
                                </Link>
                              ))}
                            </div>
                          )}
                          {m.footer && (
                            <Link
                              to={m.footer.to}
                              className="group mt-1.5 flex items-center justify-between rounded-2xl bg-canvas-alt hover:bg-surface-2 px-4 py-3 text-sm font-semibold text-accent-copy transition-colors"
                            >
                              {m.footer.label}
                              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                          )}
                        </div>

                        {m.promo && (
                          <div className="relative hidden xl:flex w-52 shrink-0 flex-col justify-end overflow-hidden rounded-2xl bg-ink-glow p-5 text-foreground">
                            <div className="absolute inset-0 bg-grid-dark" aria-hidden />
                            <div className="relative">
                              <p className="font-display text-lg font-bold leading-tight">{m.promo.title}</p>
                              <p className="mt-1.5 text-xs leading-relaxed text-muted">{m.promo.text}</p>
                              <Link
                                to={m.promo.to}
                                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-copy hover:text-foreground"
                              >
                                {m.promo.cta}
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {[
            ["/careers", "Careers"],
            ["/contact", "Contact"],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `${linkBase} ${isActive ? on : idle}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+917871190213"
            className="hidden xl:inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            <Phone className="w-4 h-4 text-brand-copy" />
            +91 78711 90213
          </a>
          <Link to="/contact?type=demo" className="group btn btn-mint !py-2.5 !px-5 !text-sm">
            Get a Demo
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobile((v) => !v)}
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
          className="lg:hidden grid place-items-center w-11 h-11 rounded-full border border-line text-foreground hover:bg-surface-2"
        >
          {mobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* ---------- Mobile drawer ---------- */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 bottom-0 overflow-y-auto bg-surface text-foreground border-t border-line"
            style={{ top: "var(--header-h)" }}
          >
            <div className="px-4 py-5 space-y-1">
              <Link to="/" className="block rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground hover:bg-surface-2">
                Home
              </Link>

              {menus.map((m) => {
                const isOpen = mobileSection === m.key;
                const list = m.items || m.chips.map((c) => ({ ...c, icon: "Building2" }));
                return (
                  <div key={m.key} className="rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setMobileSection(isOpen ? null : m.key)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground hover:bg-surface-2"
                    >
                      {m.label}
                      <ChevronDown className={`w-5 h-5 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-5 border-l border-line pl-2 pb-2">
                            {m.footer && (
                              <Link to={m.footer.to} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-copy">
                                {m.footer.label} →
                              </Link>
                            )}
                            {list.map((it) => (
                              <Link
                                key={it.label}
                                to={it.to}
                                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] text-muted hover:bg-surface-2 hover:text-foreground"
                              >
                                <Icon name={it.icon} className="w-4 h-4 text-brand-copy" />
                                {it.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <Link to="/careers" className="block rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground hover:bg-surface-2">
                Careers
              </Link>
              <Link to="/contact" className="block rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground hover:bg-surface-2">
                Contact
              </Link>

              <Link to="/contact?type=demo" className="btn btn-mint !flex mt-4 w-full !py-3.5">
                Get a Demo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
