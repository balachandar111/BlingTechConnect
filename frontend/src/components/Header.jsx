import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        isScrolled ? "shadow-lg" : ""
      } bg-white`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <a
            href="/"
            className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
          >
            BlingTech
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/" className="text-gray-700 hover:text-blue-600 transition">
            Home
          </a>
          <div className="relative group">
            <button className="text-gray-700 hover:text-blue-600 transition flex items-center gap-1">
              Solutions
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
            <div className="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <a
                href="/solutions/anti-counterfeiting"
                className="block px-4 py-2 hover:bg-blue-50 first:rounded-t-lg text-gray-700"
              >
                Anti-Counterfeiting
              </a>
              <a
                href="/solutions/track-trace"
                className="block px-4 py-2 hover:bg-blue-50 text-gray-700"
              >
                Track & Trace
              </a>
              <a
                href="/solutions/customer-engagement"
                className="block px-4 py-2 hover:bg-blue-50 last:rounded-b-lg text-gray-700"
              >
                Customer Engagement
              </a>
            </div>
          </div>
          <a
            href="/products"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Products
          </a>
          <a
            href="/industries"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Industries
          </a>
          <a
            href="/contact"
            className="text-gray-700 hover:text-blue-600 transition"
          >
            Contact
          </a>
        </div>

        {/* CTA Button */}
        <motion.a
          href="/contact"
          className="hidden md:block px-6 py-2 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Request Demo
        </motion.a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          className="md:hidden bg-white border-t"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="px-4 py-4 space-y-3">
            <a href="/" className="block text-gray-700 hover:text-blue-600">
              Home
            </a>
            <a
              href="/solutions/anti-counterfeiting"
              className="block text-gray-700 hover:text-blue-600"
            >
              Anti-Counterfeiting
            </a>
            <a
              href="/solutions/track-trace"
              className="block text-gray-700 hover:text-blue-600"
            >
              Track & Trace
            </a>
            <a
              href="/solutions/customer-engagement"
              className="block text-gray-700 hover:text-blue-600"
            >
              Customer Engagement
            </a>
            <a
              href="/products"
              className="block text-gray-700 hover:text-blue-600"
            >
              Products
            </a>
            <a
              href="/industries"
              className="block text-gray-700 hover:text-blue-600"
            >
              Industries
            </a>
            <a
              href="/contact"
              className="block text-gray-700 hover:text-blue-600"
            >
              Contact
            </a>
            <a
              href="/contact"
              className="block px-4 py-2 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-center"
            >
              Request Demo
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
