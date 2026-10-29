// privacy-policy.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Shield,
  Mail,
  MapPin,
  Lock,
} from "lucide-react";

const sections = [
  { id: "intro", title: "Introduction" },
  { id: "info-collected", title: "1. Information We Collect" },
  { id: "how-we-use", title: "2. How We Use Your Information" },
  { id: "sharing", title: "3. Sharing of Information" },
  { id: "security", title: "4. Data Security" },
  { id: "retention", title: "5. Data Retention" },
  { id: "your-rights", title: "6. Your Rights" },
  { id: "transfers", title: "7. International Data Transfers" },
  { id: "cookies", title: "8. Cookies & Tracking Technologies" },
  { id: "children", title: "9. Children’s Privacy" },
  { id: "changes", title: "10. Changes to This Policy" },
  { id: "contact", title: "11. Contact Us" },
];

export default function PrivacyPolicy() {
  const [openSections, setOpenSections] = useState(new Set(["intro"]));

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
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Privacy Policy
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
              Bling Tech Connect ("we", "us", or "our") is committed to
              protecting your privacy. This Privacy Policy explains how we
              collect, use, disclose, and safeguard your information when you
              visit our website, use our services, or interact with us.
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
                    {/* Content for each section */}

                    {section.id === "intro" && (
                      <p className="text-slate-700 dark:text-slate-300">
                        We encourage you to read this policy carefully. By using
                        our services, you consent to the practices described
                        here.
                      </p>
                    )}

                    {section.id === "info-collected" && (
                      <div className="space-y-6 text-slate-700 dark:text-slate-300">
                        <h3 className="text-lg font-semibold">
                          Personal Information You Provide
                        </h3>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>
                            Name, email address, phone number, company name
                          </li>
                          <li>
                            Billing and payment details (processed securely via
                            third-party providers)
                          </li>
                          <li>
                            Account credentials (stored securely with hashing)
                          </li>
                          <li>
                            Any information you submit through forms, demos, or
                            support tickets
                          </li>
                        </ul>

                        <h3 className="text-lg font-semibold mt-6">
                          Automatically Collected Information
                        </h3>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>
                            IP address, browser type & version, device
                            information
                          </li>
                          <li>
                            Usage data (pages viewed, time spent, features used)
                          </li>
                          <li>
                            Cookies, web beacons, and similar tracking
                            technologies
                          </li>
                        </ul>

                        <h3 className="text-lg font-semibold mt-6">
                          Data Processed on Behalf of Clients
                        </h3>
                        <p>
                          When providing anti-counterfeiting, track & trace, or
                          customer engagement solutions, we act as a data
                          processor and handle data (e.g., serial numbers, scan
                          events, interaction logs) strictly as instructed by
                          our business clients.
                        </p>
                      </div>
                    )}

                    {section.id === "how-we-use" && (
                      <ul className="list-disc pl-6 space-y-3 text-slate-700 dark:text-slate-300">
                        <li>
                          To provide, operate, maintain, and improve our
                          services
                        </li>
                        <li>
                          To communicate with you (support inquiries, service
                          updates, promotional messages – where consent is
                          given)
                        </li>
                        <li>To process transactions and prevent fraud</li>
                        <li>
                          To comply with legal obligations and enforce our
                          agreements
                        </li>
                        <li>
                          To perform analytics, research, and product
                          development
                        </li>
                      </ul>
                    )}

                    {section.id === "sharing" && (
                      <div className="space-y-4 text-slate-700 dark:text-slate-300">
                        <p className="font-medium">
                          We do not sell your personal information.
                        </p>
                        <p>We may share your data with:</p>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>
                            Service providers (cloud infrastructure, analytics,
                            payment processors, customer support tools)
                          </li>
                          <li>
                            Legal authorities when required by law or to protect
                            rights/safety
                          </li>
                          <li>
                            Business partners only with your explicit consent or
                            as required under a client agreement
                          </li>
                        </ul>
                      </div>
                    )}

                    {section.id === "security" && (
                      <p className="text-slate-700 dark:text-slate-300">
                        We use commercially reasonable technical,
                        administrative, and organizational measures to protect
                        your data (encryption in transit & at rest, access
                        controls, regular security assessments). However, no
                        internet-based system is 100% secure.
                      </p>
                    )}

                    {section.id === "retention" && (
                      <p className="text-slate-700 dark:text-slate-300">
                        We keep personal data only for as long as necessary to
                        fulfill the purposes outlined in this policy, to meet
                        legal or contractual obligations, or to resolve disputes
                        (typically 5–7 years for financial/accounting records).
                      </p>
                    )}

                    {section.id === "your-rights" && (
                      <div className="space-y-4 text-slate-700 dark:text-slate-300">
                        <p>
                          Depending on your location and applicable law, you may
                          have the right to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>
                            Access, correct, update, or delete your personal
                            data
                          </li>
                          <li>
                            Object to or restrict certain processing activities
                          </li>
                          <li>Request data portability</li>
                          <li>
                            Withdraw consent at any time (where processing is
                            consent-based)
                          </li>
                        </ul>
                        <p className="mt-4">
                          To exercise these rights, please contact us at{" "}
                          <strong> support@blingreward.com</strong>.
                        </p>
                      </div>
                    )}

                    {section.id === "transfers" && (
                      <p className="text-slate-700 dark:text-slate-300">
                        Your information may be transferred to and processed in
                        India or other countries where our affiliates or service
                        providers operate. We ensure appropriate safeguards
                        (such as standard contractual clauses) are in place for
                        such transfers.
                      </p>
                    )}

                    {section.id === "cookies" && (
                      <p className="text-slate-700 dark:text-slate-300">
                        We use essential, functional, analytics, and (where
                        permitted) marketing cookies. You can manage your
                        preferences through our cookie banner or your browser
                        settings. For more details, see our Cookie Policy
                        (coming soon).
                      </p>
                    )}

                    {section.id === "children" && (
                      <p className="text-slate-700 dark:text-slate-300">
                        Our services are not intended for individuals under 18
                        years of age. We do not knowingly collect personal
                        information from children.
                      </p>
                    )}

                    {section.id === "changes" && (
                      <p className="text-slate-700 dark:text-slate-300">
                        We may update this Privacy Policy from time to time.
                        Changes will be posted on this page with an updated
                        “Last updated” date. We encourage you to review this
                        policy periodically.
                      </p>
                    )}

                    {section.id === "contact" && (
                      <div className="space-y-6">
                        <p className="text-slate-700 dark:text-slate-300">
                          If you have questions or concerns about this Privacy
                          Policy or our data practices, please contact our
                          privacy team:
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="flex items-start gap-4 p-5 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-lg">
                            <Mail className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mt-1" />
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white">
                                Email
                              </p>
                              <a
                                href="mailto:privacy@blingtechconnect.com"
                                className="text-indigo-600 dark:text-indigo-400 hover:underline"
                              >
                                privacy@blingtechconnect.com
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

                        <div className="mt-6 p-5 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                          <p className="text-sm text-yellow-800 dark:text-yellow-200 flex items-center gap-2">
                            <Lock className="w-5 h-5" />
                            For urgent security or data breach concerns, please
                            contact us immediately.
                          </p>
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
              to="/terms-and-conditions"
              className="text-indigo-600 dark:text-indigo-400 hover:underline mx-3"
            >
              Terms & Conditions
            </Link>
            <Link
              to="refund policy"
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
