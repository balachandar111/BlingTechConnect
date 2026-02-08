// src/components/Footer.jsx
import { motion } from "framer-motion";
import {
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="bg-linear-to-b from-gray-900 to-gray-950 text-gray-300"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand & Tagline */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <Sparkles className="w-8 h-8 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
              <span className="text-2xl font-bold bg-linear-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
                BlingTech
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Empowering brands with QR-based traceability, anti-counterfeiting,
              and customer engagement solutions.
            </p>
            <div className="flex gap-5">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              {/* Add more socials as needed */}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Solutions</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/solutions/anti-counterfeiting"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Anti-Counterfeiting
                </a>
              </li>
              <li>
                <a
                  href="/solutions/track-trace"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Track & Trace
                </a>
              </li>
              <li>
                <a
                  href="/solutions/customer-engagement"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Customer Engagement
                </a>
              </li>
              <li>
                <a
                  href="/solutions/retail-intelligence"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Retail Intelligence
                </a>
              </li>
            </ul>
          </div>

          {/* Products & Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Products</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/products"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="/products/dealer-order-management"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  Dealer Order Management
                </a>
              </li>
              <li>
                <a
                  href="/products/ai-chatbot"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  AI Chatbot
                </a>
              </li>
              <li>
                <a
                  href="/products/rfid-inventory"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  RFID Inventory
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Company</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="/about" className="hover:text-indigo-400 transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="hover:text-indigo-400 transition"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="hover:text-indigo-400 transition"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-indigo-400 transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-sm space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-400" />
                <a
                  href="mailto:hello@blingtech.com"
                  className="hover:text-indigo-400 transition"
                >
                  hello@blingtech.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-400" />
                <span>+91 11 1234 5678</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-400 mt-1" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© {currentYear} BlingTech Connect. All rights reserved.</p>
          <p className="mt-2">
            Building trust, traceability, and loyalty — one QR scan at a time.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
