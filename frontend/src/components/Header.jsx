import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  PackageCheck,
  HeartHandshake,
  BarChart3,
  ShoppingCart,
  Bot,
  Warehouse,
  AppWindow,
  Gift,
  Coffee,
  Wine,
  Smartphone,
  Brush,
  Pill,
  Sparkles,
} from "lucide-react";

// import { solutions } from "../data/solutions";
// import { products } from "../data/products";
// import { industries } from "../data/industries";

import logoDark from "../../public/assets/logo-dark.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const MotionLink = motion(Link);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <motion.header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-lg"
          : "bg-white shadow-sm"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          {/* <Sparkles className="w-8 h-8 text-indigo-600" />
          <span className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
            BlingTech
          </span> */}
          <img
            src={logoDark}
            alt="Bling Tech Connect"
            width={100}
            height={40}
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <Link
            to="/"
            className={`flex items-center gap-1.5 font-medium transition-colors ${
              isActive("/")
                ? "text-indigo-600"
                : "text-gray-700 hover:text-indigo-600"
            }`}
          >
            Home
          </Link>

          {/* Solutions Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-indigo-600 transition">
              Solutions
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top">
              <div className="py-2">
                <Link
                  to="/solutions/anti-counterfeiting"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <ShieldCheck className="w-5 h-5 text-indigo-600" />
                  Anti-Counterfeiting
                </Link>
                <Link
                  to="/solutions/track-trace"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <PackageCheck className="w-5 h-5 text-indigo-600" />
                  Track & Trace
                </Link>
                <Link
                  to="/solutions/customer-engagement"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <HeartHandshake className="w-5 h-5 text-indigo-600" />
                  Customer Engagement
                </Link>
                <Link
                  to="/solutions/retail-intelligence"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  Retail Intelligence
                </Link>
              </div>
            </div>
          </div>

          {/* Products Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-indigo-600 transition">
              Products
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full mt-3 w-72 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top">
              <div className="py-2">
                <Link
                  to="/products"
                  className="block px-5 py-3 hover:bg-indigo-50 transition font-medium text-indigo-700 border-b border-gray-100"
                >
                  All Products →
                </Link>
                <Link
                  to="/products/dealer-order-management"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <ShoppingCart className="w-5 h-5 text-indigo-600" />
                  Dealer Order Management
                </Link>
                <Link
                  to="/products/ai-chatbot"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Bot className="w-5 h-5 text-indigo-600" />
                  AI Chatbot
                </Link>
                <Link
                  to="/products/rfid-inventory"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Warehouse className="w-5 h-5 text-indigo-600" />
                  RFID Inventory
                </Link>
                <Link
                  to="/products/custom-apps"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <AppWindow className="w-5 h-5 text-indigo-600" />
                  Custom Apps
                </Link>
                <Link
                  to="/products/bling-reward"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Gift className="w-5 h-5 text-indigo-600" />
                  Bling Reward
                </Link>
              </div>
            </div>
          </div>

          {/* Services Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-indigo-600 transition">
              Services
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top">
              <div className="py-2">
                <Link
                  to="/services/brand-development"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <ShieldCheck className="w-5 h-5 text-indigo-600" />
                  Brand Development
                </Link>
                <Link
                  to="/services/tech-gap-analysis"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <PackageCheck className="w-5 h-5 text-indigo-600" />
                  Technology Gap Analysis
                </Link>
                <Link
                  to="/services/erp-integration"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <HeartHandshake className="w-5 h-5 text-indigo-600" />
                  SAP / ERP
                </Link>
                <Link
                  to="/services/cloud-services"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  Cloud Services
                </Link>
                <Link
                  to="/services/ams"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  AMS
                </Link>
              </div>
            </div>
          </div>

          {/* Industries Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-indigo-600 transition">
              Industries
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top">
              <div className="py-2">
                <Link
                  to="/industries"
                  className="block px-5 py-3 hover:bg-indigo-50 transition font-medium text-indigo-700 border-b border-gray-100"
                >
                  All Industries →
                </Link>
                <Link
                  to="/industries/fmcg"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Coffee className="w-5 h-5 text-indigo-600" />
                  FMCG & Food
                </Link>
                <Link
                  to="/industries/beverages"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Wine className="w-5 h-5 text-indigo-600" />
                  Beverages & Liquor
                </Link>
                <Link
                  to="/industries/electronics"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Smartphone className="w-5 h-5 text-indigo-600" />
                  Electronics
                </Link>
                <Link
                  to="/industries/beauty"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Brush className="w-5 h-5 text-indigo-600" />
                  Beauty & Care
                </Link>
                <Link
                  to="/industries/pharma"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Pill className="w-5 h-5 text-indigo-600" />
                  Pharma & Healthcare
                </Link>
                {/* Add more as needed */}
              </div>
            </div>
          </div>

          <Link
            to="/contact"
            className={`font-medium transition-colors ${
              isActive("/contact")
                ? "text-indigo-600"
                : "text-gray-700 hover:text-indigo-600"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Desktop CTA */}
        <MotionLink
          to="/contact"
          className="hidden lg:flex items-center gap-2 px-6 py-3 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold shadow-md hover:shadow-lg hover:from-indigo-700 hover:to-blue-700 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <Sparkles className="w-5 h-5" />
          Get a Demo
        </MotionLink>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-gray-700 hover:text-indigo-600 transition"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-7 h-7" />
          ) : (
            <Menu className="w-7 h-7" />
          )}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 lg:hidden z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <Link
                    to="/"
                    className="text-2xl font-bold text-indigo-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    BlingTech
                  </Link>
                  <button onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="w-8 h-8 text-gray-700" />
                  </button>
                </div>

                <div className="space-y-4">
                  <Link
                    to="/"
                    className="block py-3 text-lg font-medium hover:text-indigo-600 transition"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>

                  {/* Mobile Solutions */}
                  <div className="py-3">
                    <p className="font-semibold text-gray-900 mb-2">
                      Solutions
                    </p>
                    <div className="pl-4 space-y-3 text-gray-700">
                      <Link
                        to="/solutions/anti-counterfeiting"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Anti-Counterfeiting
                      </Link>
                      <Link
                        to="/solutions/track-trace"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Track & Trace
                      </Link>
                      <Link
                        to="/solutions/customer-engagement"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Customer Engagement
                      </Link>
                    </div>
                  </div>

                  {/* Mobile Products */}
                  <div className="py-3">
                    <p className="font-semibold text-gray-900 mb-2">Products</p>
                    <div className="pl-4 space-y-3 text-gray-700">
                      <Link
                        to="/products"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        All Products
                      </Link>
                      <Link
                        to="/products/dealer-order-management"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Dealer Order Management
                      </Link>
                      <Link
                        to="/products/ai-chatbot"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        AI Chatbot
                      </Link>
                    </div>
                  </div>

                  {/* Mobile Services – NEW */}
                  <div className="py-3">
                    <p className="font-semibold text-gray-900 mb-2">Services</p>
                    <div className="pl-4 space-y-3 text-gray-700">
                      <Link
                        to="/services/brand-development"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Brand Development
                      </Link>
                      <Link
                        to="/services/tech-gap-analysis"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Technology Gap Analysis
                      </Link>
                      <Link
                        to="/services/erp-integration"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        SAP / ERP
                      </Link>
                      <Link
                        to="/services/cloud-services"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Cloud Services
                      </Link>
                      <Link
                        to="/services/ams"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        AMS
                      </Link>
                    </div>
                  </div>

                  {/* Mobile Industries */}
                  <div className="py-3">
                    <p className="font-semibold text-gray-900 mb-2">
                      Industries
                    </p>
                    <div className="pl-4 space-y-3 text-gray-700">
                      <Link
                        to="/industries"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        All Industries
                      </Link>
                      <Link
                        to="/industries/fmcg"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        FMCG & Food
                      </Link>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="block py-3 text-lg font-medium hover:text-indigo-600 transition"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>

                  <Link
                    to="/contact"
                    className="block mt-6 px-6 py-4 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold text-center shadow-md"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get a Demo
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
