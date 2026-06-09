// src/components/Footer.jsx
import { motion } from "framer-motion";
import {
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  ShieldCheck,
  ShoppingCart,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

import logoLight from "/assets/logo_light.png";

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
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand & Tagline + Socials */}
          <div className="space-y-6 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src={logoLight}
                alt="Bling Tech Connect"
                width={100}
                height={40}
              />
            </Link>

            <h6 className=" font-semibold text-white">
              Bling Tech Connect OPC Pvt Ltd
            </h6>

            <p className="text-gray-400 leading-relaxed max-w-xs">
              Empowering brands with QR-based traceability, anti-counterfeiting,
              and meaningful customer engagement.
            </p>

            <div className="flex gap-6">
              <a
                href="https://www.instagram.com/bling_reward/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/bling-tech-connect-pvt-ltd/?originalSubdomain=in"
                target="_blank"
                rel="oopsenerr"
                className="hover:text-indigo-400 transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              Solutions
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/solutions/anti-counterfeiting"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Anti-Counterfeiting
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/track-trace"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Track & Trace
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/customer-engagement"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Customer Engagement
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/retail-intelligence"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Retail Intelligence
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/social-intelligence"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Social Intelligence
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/digital-warranty"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Digital Warranty
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-indigo-400" />
              Products
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/products"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group font-medium"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  All Products →
                </Link>
              </li>
              <li>
                <Link
                  to="/products/dealer-order-management"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Dealer Order Management
                </Link>
              </li>
              <li>
                <Link
                  to="/products/ai-chatbot"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  AI Chatbot
                </Link>
              </li>
              <li>
                <Link
                  to="/products/rfid-inventory"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  RFID Inventory management
                </Link>
              </li>
              <li>
                <Link
                  to="/products/custom-apps"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Custom Application Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Services - NEW */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-indigo-400" />
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/services/brand-development"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Brand Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/tech-gap-analysis"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Technology Gap Analysis
                </Link>
              </li>
              <li>
                <Link
                  to="/services/quick-commerce-optimization"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Quick Commerce Optimization
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ecommerce-optimization"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  E-Commerce Optimization
                </Link>
              </li>
              <li>
                <Link
                  to="/services/erp-integration"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  SAP / ERP Integration
                </Link>
              </li>
              <li>
                <Link
                  to="/services/cloud-services"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  Cloud Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ams"
                  className="flex items-center gap-2 hover:text-indigo-400 transition group"
                >
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  AMS
                </Link>
              </li>
            </ul>
          </div>

          {/* Company + Contact */}
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Company</h4>
              <ul className="space-y-3 text-sm">
                {/* <li>
                  <Link
                    to="/about"
                    className="hover:text-indigo-400 transition"
                  >
                    About Us
                  </Link>
                </li> */}
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-indigo-400 transition"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="hover:text-indigo-400 transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="hover:text-indigo-400 transition"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    to="/refund"
                    className="hover:text-indigo-400 transition"
                  >
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-400 shrink-0" />
                <a
                  href="mailto:support@blingreward.com"
                  className="hover:text-indigo-400 transition wrap-break-words"
                >
                  support@blingreward.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-400 shrink-0" />
                <span>+91 7871190213</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-400 mt-1 shrink-0" />
                <span>
                  SENATE SPACE (INDIA) PRIVATE LIMITED, No. W-126, 3rd Floor,
                  3rd Avenue, Anna Nagar, Chennai – 600 040, Tamil Nadu, India,
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>
            © {currentYear} Bling Tech Connect OPC Pvt Ltd. All rights reserved.
          </p>
          <p className="mt-2 text-gray-400">
            Building trust, traceability, and loyalty — one QR scan at a time.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
