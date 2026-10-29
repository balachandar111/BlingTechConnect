import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import Icon from "./ui/Icon";
import {
  navSolutions,
  navProducts,
  navServices,
  navIndustries,
} from "../data/navigation";

import logoDark from "/assets/logo-dark.png";

const menus = [
  {
    key: "solutions",
    label: "Solutions",
    items: navSolutions,
    cols: 2,
    footer: { label: "View all solutions", to: "/solutions" },
    prefix: "/solutions",
  },
  {
    key: "products",
    label: "Products",
    items: navProducts,
    cols: 1,
    footer: { label: "View all products", to: "/products" },
    prefix: "/products",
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
    "relative px-3 py-2 text-[15px] font-medium rounded-lg transition-colors";

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_4px_30px_rgba(15,23,42,0.06)]"
          : "bg-white border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <Link to="/" className="flex items-center shrink-0" aria-label="Bling Tech Connect – Home">
          <img src={logoDark} alt="Bling Tech Connect" width={100} height={40} />
        </Link>

        {/* ---------- Desktop ---------- */}
        <div className="hidden lg:flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? "text-indigo-600" : "text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/60"}`
            }
          >
            Home
          </NavLink>

          {menus.map((m) => {
            const active = pathname.startsWith(m.prefix);
            const isOpen = open === m.key;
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
                  className={`${linkBase} inline-flex items-center gap-1 ${
                    active || isOpen
                      ? "text-indigo-600 bg-indigo-50/60"
                      : "text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/60"
                  }`}
                >
                  {m.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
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
                        m.cols === 2 ? "w-[34rem]" : m.chips ? "w-[26rem]" : "w-[20rem]"
                      }`}
                    >
                      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-2xl shadow-indigo-900/10 p-3">
                        {m.items && (
                          <div className={`grid gap-1 ${m.cols === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
                            {m.items.map((it) => (
                              <Link
                                key={it.to}
                                to={it.to}
                                className="group flex items-start gap-3 rounded-xl p-3 hover:bg-indigo-50/70 transition-colors"
                              >
                                <span className="mt-0.5 grid place-items-center w-9 h-9 shrink-0 rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                  <Icon name={it.icon} className="w-[18px] h-[18px]" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-slate-900">
                                    {it.label}
                                  </span>
                                  <span className="block text-xs text-slate-500 leading-snug">
                                    {it.desc}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                        {m.chips && (
                          <div className="flex flex-wrap gap-2 p-2">
                            {m.chips.map((c) => (
                              <Link
                                key={c.label}
                                to={c.to}
                                className="px-3.5 py-1.5 rounded-full border border-slate-200 text-sm text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                              >
                                {c.label}
                              </Link>
                            ))}
                          </div>
                        )}
                        {m.footer && (
                          <Link
                            to={m.footer.to}
                            className="group mt-2 flex items-center justify-between rounded-xl bg-slate-50 hover:bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 transition-colors"
                          >
                            {m.footer.label}
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </Link>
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
              className={({ isActive }) =>
                `${linkBase} ${isActive ? "text-indigo-600" : "text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/60"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link
            to="/contact?type=demo"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 hover:shadow-lg hover:shadow-indigo-600/30 hover:-translate-y-0.5 transition-all"
          >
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
          className="lg:hidden grid place-items-center w-11 h-11 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          {mobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* ---------- Mobile drawer ---------- */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 64px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-y-auto bg-white border-t border-slate-100"
          >
            <div className="px-4 py-4 space-y-1">
              <Link to="/" className="block rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-50">
                Home
              </Link>

              {menus.map((m) => {
                const isOpen = mobileSection === m.key;
                const list = m.items || m.chips.map((c) => ({ ...c, icon: "Building2" }));
                return (
                  <div key={m.key} className="rounded-xl">
                    <button
                      type="button"
                      onClick={() => setMobileSection(isOpen ? null : m.key)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-50"
                    >
                      {m.label}
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-4 border-l border-indigo-100 pl-2 pb-2">
                            {m.footer && (
                              <Link to={m.footer.to} className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-indigo-700">
                                {m.footer.label} →
                              </Link>
                            )}
                            {list.map((it) => (
                              <Link
                                key={it.label}
                                to={it.to}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-indigo-50"
                              >
                                <Icon name={it.icon} className="w-4 h-4 text-indigo-600" />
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

              <Link to="/careers" className="block rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-50">
                Careers
              </Link>
              <Link to="/contact" className="block rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-50">
                Contact
              </Link>

              <Link
                to="/contact?type=demo"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3.5 font-semibold text-white"
              >
                Get a Demo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
