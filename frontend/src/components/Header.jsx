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
  ClipboardCheck,
  ShoppingBag,
  ShoppingCartIcon,
} from "lucide-react";

import logoDark from "/assets/logo-dark.png";
import { FaInstagram } from "react-icons/fa";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Mobile accordion states
  const [openSection, setOpenSection] = useState(null);

  const location = useLocation();

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const MotionLink = motion(Link);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <>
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
                  <Link
                    to="/solutions/social-intelligence"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                  >
                    <FaInstagram className="w-5 h-5 text-indigo-600" />
                    Social Intelligence
                  </Link>
                  <Link
                    to="/solutions/digital-warranty"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                  >
                    <ClipboardCheck className="w-5 h-5 text-indigo-600" />
                    Digital Warranty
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
                    RFID Inventory Management
                  </Link>
                  <Link
                    to="/products/custom-apps"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                  >
                    <AppWindow className="w-5 h-5 text-indigo-600" />
                    Custom Application Development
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
                    to="/services/quick-commerce-optimization"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                  >
                    <ShoppingBag className="w-5 h-5 text-indigo-600" />
                    Quick Commerce Optimization
                  </Link>
                  <Link
                    to="/services/ecommerce-optimization"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                  >
                    <ShoppingCartIcon className="w-5 h-5 text-indigo-600" />
                    E-Commerce Optimization
                  </Link>
                  <Link
                    to="/services/erp-integration"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                  >
                    <HeartHandshake className="w-5 h-5 text-indigo-600" />
                    SAP / ERP Integration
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

            {/* Industries Dropdown  */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-indigo-600 transition">
                Industries
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full mt-3 w-72 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 origin-top">
                <div className="py-2 max-h-[70vh] overflow-y-auto">
                  <Link
                    to="/industries"
                    className="block px-5 py-3 hover:bg-indigo-50 transition font-medium text-indigo-700 border-b border-gray-100"
                  >
                    All Industries →
                  </Link>
                  {/* <Link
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
                <Link
                  to="/industries/education"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  Education & Ed-tech
                </Link>
                <Link
                  to="/industries/advertising"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Megaphone className="w-5 h-5 text-indigo-600" />
                  Advertising
                </Link>
                <Link
                  to="/industries/real-estate"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Building2 className="w-5 h-5 text-indigo-600" />
                  Real Estate & Infrastructure
                </Link>
                <Link
                  to="/industries/agro"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Leaf className="w-5 h-5 text-indigo-600" />
                  Agro
                </Link>
                <Link
                  to="/industries/automobiles"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Car className="w-5 h-5 text-indigo-600" />
                  Automobiles
                </Link>
                <Link
                  to="/industries/sports"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Dumbbell className="w-5 h-5 text-indigo-600" />
                  Sports and Fitness
                </Link>
                <Link
                  to="/industries/fashion"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50 transition"
                >
                  <Shirt className="w-5 h-5 text-indigo-600" />
                  Fashion and Apparels
                </Link> */}
                </div>
              </div>
            </div>

            <Link
              to="/careers"
              className={`font-medium transition-colors ${
                isActive("/careers")
                  ? "text-indigo-600"
                  : "text-gray-700 hover:text-indigo-600"
              }`}
            >
              Careers
            </Link>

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
      </motion.header>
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
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-2xl overflow-y-auto"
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

                <div className="space-y-2">
                  <Link
                    to="/"
                    className="block py-3 px-4 text-lg font-medium hover:bg-indigo-50 rounded-lg transition"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>

                  {/* Mobile Solutions Accordion */}
                  <div>
                    <button
                      onClick={() => toggleSection("solutions")}
                      className="w-full flex justify-between items-center py-3 px-4 text-lg font-semibold hover:bg-indigo-50 rounded-lg transition"
                    >
                      Solutions
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${openSection === "solutions" ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {openSection === "solutions" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-6 space-y-3 py-2 text-gray-700"
                        >
                          <Link
                            to="/solutions/anti-counterfeiting"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Anti-Counterfeiting
                          </Link>
                          <Link
                            to="/solutions/track-trace"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Track & Trace
                          </Link>
                          <Link
                            to="/solutions/customer-engagement"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Customer Engagement
                          </Link>
                          <Link
                            to="/solutions/retail-intelligence"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Retail Intelligence
                          </Link>
                          <Link
                            to="/solutions/social-intelligence"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            social Intelligence
                          </Link>
                          <Link
                            to="/solutions/digital-warranty"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Digital Warranty
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile Products Accordion */}
                  <div>
                    <button
                      onClick={() => toggleSection("products")}
                      className="w-full flex justify-between items-center py-3 px-4 text-lg font-semibold hover:bg-indigo-50 rounded-lg transition"
                    >
                      Products
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${openSection === "products" ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {openSection === "products" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-6 space-y-3 py-2 text-gray-700"
                        >
                          <Link
                            to="/products"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="font-medium text-indigo-700"
                          >
                            All Products →
                          </Link>
                          <Link
                            to="/products/dealer-order-management"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Dealer Order Management
                          </Link>
                          <Link
                            to="/products/ai-chatbot"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            AI Chatbot
                          </Link>
                          <Link
                            to="/products/rfid-inventory"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            RFID Inventory Management
                          </Link>
                          <Link
                            to="/products/custom-apps"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Custom Application Development
                          </Link>
                          <Link
                            to="/products/bling-reward"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Bling Reward
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile Services Accordion */}
                  <div>
                    <button
                      onClick={() => toggleSection("services")}
                      className="w-full flex justify-between items-center py-3 px-4 text-lg font-semibold hover:bg-indigo-50 rounded-lg transition"
                    >
                      Services
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${openSection === "services" ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {openSection === "services" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-6 space-y-3 py-2 text-gray-700"
                        >
                          <Link
                            to="/services/brand-development"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Brand Development
                          </Link>
                          <Link
                            to="/services/tech-gap-analysis"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Technology Gap Analysis
                          </Link>
                          <Link
                            to="/services/quick-commerce-optimization"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Quick Commerce Optimization
                          </Link>
                          <Link
                            to="/services/ecommerce-optimization"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            E-Commerce Optimization
                          </Link>
                          <Link
                            to="/services/erp-integration"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            SAP / ERP Integration
                          </Link>
                          <Link
                            to="/services/cloud-services"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Cloud Services
                          </Link>
                          <Link
                            to="/services/ams"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            AMS
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile Industries Accordion */}
                  <div>
                    <button
                      onClick={() => toggleSection("industries")}
                      className="w-full flex justify-between items-center py-3 px-4 text-lg font-semibold hover:bg-indigo-50 rounded-lg transition"
                    >
                      Industries
                      <ChevronDown
                        className={`w-5 h-5 transition-transform ${openSection === "industries" ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {openSection === "industries" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-6 space-y-3 py-2 text-gray-700 max-h-[50vh] overflow-y-auto"
                        >
                          <Link
                            to="/industries"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="font-medium text-indigo-700"
                          >
                            All Industries →
                          </Link>
                          {/* <Link
                            to="/industries/fmcg"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            FMCG & Food
                          </Link>
                          <Link
                            to="/industries/beverages"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Beverages & Liquor
                          </Link>
                          <Link
                            to="/industries/electronics"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Electronics
                          </Link>
                          <Link
                            to="/industries/beauty"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Beauty & Care
                          </Link>
                          <Link
                            to="/industries/pharma"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Pharma & Healthcare
                          </Link>
                          <Link
                            to="/industries/education"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Education & Ed-tech
                          </Link>
                          <Link
                            to="/industries/advertising"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Advertising
                          </Link>
                          <Link
                            to="/industries/real-estate"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Real Estate & Infrastructure
                          </Link>
                          <Link
                            to="/industries/agro"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Agro
                          </Link>
                          <Link
                            to="/industries/automobiles"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Automobiles
                          </Link>
                          <Link
                            to="/industries/sports"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Sports and Fitness
                          </Link>
                          <Link
                            to="/industries/fashion"
                            className="block py-1 hover:text-indigo-600"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Fashion and Apparels
                          </Link> */}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    to="/careers"
                    className="block py-3 px-4 text-lg font-medium hover:bg-indigo-50 rounded-lg transition"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Careers
                  </Link>

                  <Link
                    to="/contact"
                    className="block py-3 px-4 text-lg font-medium hover:bg-indigo-50 rounded-lg transition"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>

                  <Link
                    to="/contact"
                    className="block mt-8 mx-4 px-6 py-4 bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold text-center shadow-md"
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
    </>
  );
}
