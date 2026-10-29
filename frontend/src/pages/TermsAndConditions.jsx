// terms-and-conditions.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  FileText,
  Shield,
  Mail,
  MapPin,
} from "lucide-react";

const sections = [
  { id: "acceptance", title: "1. Acceptance of Terms" },
  { id: "services", title: "2. Description of Services" },
  { id: "accounts", title: "3. User Accounts & Responsibilities" },
  { id: "ip", title: "4. Intellectual Property" },
  { id: "payment", title: "5. Subscription & Payment Terms" },
  { id: "liability", title: "6. Limitation of Liability" },
  { id: "termination", title: "7. Termination" },
  { id: "governing", title: "8. Governing Law & Dispute Resolution" },
  { id: "changes", title: "9. Changes to Terms" },
  { id: "contact", title: "10. Contact Us" },
];

export default function TermsAndConditions() {
  const [openSections, setOpenSections] = useState(new Set(["acceptance"])); // open first by default

  const toggleSection = (id) => {
    const newSet = new Set(openSections);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setOpenSections(newSet);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-blue-600 to-purple-700 px-6 py-12 md:px-12 md:py-16 text-center mb-12 shadow-2xl shadow-indigo-900/20">
          <div className="absolute inset-0 bg-dots opacity-20" aria-hidden />
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" aria-hidden />
          <div className="relative">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur mb-5">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Terms & Conditions
            </h1>
            <p className="mt-4 inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-indigo-50 ring-1 ring-white/25">
              Last updated: February 16, 2026
            </p>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-12 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
            <span className="text-indigo-600 dark:text-indigo-400">
              Quick Navigation
            </span>
          </h2>
          <nav className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors flex items-center gap-2 text-sm"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <div className="prose prose-indigo dark:prose-invert max-w-none">
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-10">
              Please read these Terms and Conditions carefully before using
              Bling Tech Connect's website, products, solutions, or services.
            </p>

            {sections.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-24 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden"
              >
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left bg-linear-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800 hover:from-indigo-50 dark:hover:from-indigo-950/30 transition-colors"
                >
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {section.title}
                  </h2>
                  {openSections.has(section.id) ? (
                    <ChevronUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-slate-500 dark:text-slate-400 shrink-0" />
                  )}
                </button>

                {openSections.has(section.id) && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700">
                    {/* ────────────────────────────────────────────── */}
                    {/* Put your actual content here for each section   */}
                    {/* You can keep most of your original text         */}
                    {/* ────────────────────────────────────────────── */}

                    {section.id === "acceptance" && (
                      <div className="space-y-4 text-slate-700 dark:text-slate-300">
                        <p>
                          By accessing or using our services (website, mobile
                          applications, SaaS products, APIs, consulting, etc.),
                          you agree to be bound by these Terms. If you do not
                          agree, you must not use our services.
                        </p>
                      </div>
                    )}

                    {section.id === "services" && (
                      <div className="space-y-4 text-slate-700 dark:text-slate-300">
                        <p>
                          Bling Tech Connect provides enterprise solutions
                          including (but not limited to):
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>Anti-Counterfeiting & Brand Protection</li>
                          <li>Track & Trace / Supply Chain Visibility</li>
                          <li>Customer Engagement Platforms</li>
                          <li>Retail Intelligence & Analytics</li>
                          <li>Dealer Order Management Systems</li>
                          <li>AI-powered Chatbots</li>
                          <li>RFID & Inventory Solutions</li>
                          <li>Custom Application Development</li>
                          <li>
                            Brand Development, ERP Integration, Cloud Services
                          </li>
                        </ul>
                      </div>
                    )}

                    {/* Add other sections similarly... */}

                    {section.id === "contact" && (
                      <div className="space-y-6">
                        <p className="text-slate-700 dark:text-slate-300">
                          If you have any questions about these Terms, please
                          contact us at:
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="flex items-start gap-4 p-5 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-lg">
                            <Mail className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mt-1" />
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">
                                Email
                              </p>
                              <a
                                href="mailto:legal@blingtechconnect.com"
                                className="text-indigo-600 dark:text-indigo-400 hover:underline"
                              >
                                support@blingreward.com
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start gap-4 p-5 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-lg">
                            <MapPin className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mt-1" />
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">
                                Address
                              </p>
                              <p className="text-slate-700 dark:text-slate-300">
                                Bling Tech Connect OPC Pvt Ltd
                                <br />
                                Awfis Olympia Crystal, 11-14, Thiru Vi Ka Industrial Estate, Saidapet, Chennai – 600 032, Tamil Nadu, India
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-700 text-center text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Bling Tech Connect OPC Pvt Ltd. All
          rights reserved.
          <div className="mt-2">
            <Link
              to="/privacy-policy"
              className="text-indigo-600 dark:text-indigo-400 hover:underline mx-3"
            >
              Privacy Policy
            </Link>
            <Link
              to="/refund"
              className="text-indigo-600 dark:text-indigo-400 hover:underline mx-3"
            >
              Refund Policy
            </Link>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <Link
              to="/contact"
              className="text-indigo-600 dark:text-indigo-400 hover:underline mx-3"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
