import { NavLink } from "react-router-dom";
import { qcLinks } from "../../data/quickCommerce";

/** Sticky secondary navigation shown on every Quick Commerce page. */
export default function QcSubNav() {
  return (
    <div className="sticky top-[var(--header-h)] z-30 border-b border-line bg-surface/90 backdrop-blur">
      <nav
        aria-label="Quick Commerce sections"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex gap-1 overflow-x-auto"
      >
        {qcLinks.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/quick-commerce"}
            className={({ isActive }) =>
              `whitespace-nowrap px-4 py-3.5 text-sm font-semibold border-b-2 transition-colors ${
                isActive
                  ? "border-indigo-600 text-accent-copy"
                  : "border-transparent text-muted hover:text-accent-copy"
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
