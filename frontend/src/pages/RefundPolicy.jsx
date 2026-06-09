// refund-policy.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Wallet,
  Mail,
  MapPin,
  AlertTriangle,
} from "lucide-react";

const sections = [
  { id: "intro", title: "Introduction" },
  { id: "reward-funds", title: "1. Reward Fund Deposits" },
  { id: "distribution", title: "2. Distribution of Rewards" },
  { id: "unused-balances", title: "3. Refund of Unused Campaign Balances" },
  { id: "non-refundable", title: "4. Non-Refundable Amounts" },
  { id: "fraud", title: "5. Fraudulent, Invalid or Duplicate Claims" },
  { id: "cancellation", title: "6. Campaign Cancellation" },
  { id: "processing", title: "7. Refund Processing Time" },
  { id: "disputes", title: "8. Chargebacks & Payment Disputes" },
  { id: "changes", title: "9. Changes to this Policy" },
  { id: "contact", title: "10. Contact Us" },
];

export default function RefundPolicy() {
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
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-950 mb-4">
            <Wallet className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            Refund Policy
          </h1>

          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Last updated: June 09, 2026
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="mb-12 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            <span className="text-indigo-600 dark:text-indigo-400">
              Quick Navigation
            </span>
          </h2>

          <nav className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-4 py-2.5 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-gray-700 dark:text-gray-300 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors text-sm"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </div>

        {/* Intro */}
        <div className="prose prose-indigo dark:prose-invert max-w-none mb-8">
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            This Refund Policy explains the terms governing deposits, reward
            funds, subscriptions, and other payments made to Bling Tech Connect
            OPC Pvt Ltd ("Bling Tech Connect", "we", "our", or "us").
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="scroll-mt-24 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-linear-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-800 hover:from-indigo-50 dark:hover:from-indigo-950/30 transition-colors"
              >
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {section.title}
                </h2>

                {openSections.has(section.id) ? (
                  <ChevronUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-500 dark:text-gray-400" />
                )}
              </button>

              {openSections.has(section.id) && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-gray-700">
                  {/* INTRO */}
                  {section.id === "intro" && (
                    <p className="text-gray-700 dark:text-gray-300">
                      By using our reward management platform, QR-based customer
                      engagement programs, SaaS solutions, or related services,
                      you agree to this Refund Policy.
                    </p>
                  )}

                  {/* REWARD FUNDS */}
                  {section.id === "reward-funds" && (
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                      <p>
                        Organizations, brands, manufacturers, distributors, and
                        other business customers may deposit funds into their
                        reward program wallet or campaign account.
                      </p>

                      <p>
                        These funds are held and administered by Bling Tech
                        Connect solely for operating approved customer reward
                        campaigns.
                      </p>
                    </div>
                  )}

                  {/* DISTRIBUTION */}
                  {section.id === "distribution" && (
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                      <p>
                        Rewards are distributed to eligible end customers after
                        successful verification of:
                      </p>

                      <ul className="list-disc pl-6 space-y-2">
                        <li>QR code scans</li>
                        <li>Product purchase validation</li>
                        <li>Serial number verification</li>
                        <li>Campaign-specific eligibility criteria</li>
                        <li>Fraud prevention checks</li>
                      </ul>

                      <p>
                        Once a reward has been successfully credited or
                        transferred to an end customer, it is considered
                        utilized and is non-refundable.
                      </p>
                    </div>
                  )}

                  {/* UNUSED BALANCES */}
                  {section.id === "unused-balances" && (
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                      <p>
                        Clients may request a refund of unused and unallocated
                        reward balances subject to:
                      </p>

                      <ul className="list-disc pl-6 space-y-2">
                        <li>Campaign completion or termination</li>
                        <li>Settlement of pending reward claims</li>
                        <li>Fraud review and reconciliation</li>
                        <li>
                          Deduction of applicable service fees, taxes, banking,
                          or transaction charges
                        </li>
                      </ul>

                      <p>
                        Approved refunds will be transferred to the client's
                        registered bank account.
                      </p>
                    </div>
                  )}

                  {/* NON REFUNDABLE */}
                  {section.id === "non-refundable" && (
                    <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Rewards already distributed</li>
                      <li>Subscription fees</li>
                      <li>Platform setup fees</li>
                      <li>Implementation charges</li>
                      <li>Custom development fees</li>
                      <li>Consulting and professional services</li>
                      <li>Third-party processing fees</li>
                      <li>Applicable taxes and government charges</li>
                    </ul>
                  )}

                  {/* FRAUD */}
                  {section.id === "fraud" && (
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                      <p>
                        We reserve the right to reject, reverse, suspend, or
                        investigate reward claims that are determined to be:
                      </p>

                      <ul className="list-disc pl-6 space-y-2">
                        <li>Fraudulent</li>
                        <li>Duplicate</li>
                        <li>Manipulated</li>
                        <li>Unauthorized</li>
                        <li>In violation of campaign rules</li>
                      </ul>

                      <p>
                        No refunds or compensation shall be payable for rejected
                        or invalid claims.
                      </p>
                    </div>
                  )}

                  {/* CANCELLATION */}
                  {section.id === "cancellation" && (
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                      <p>If a client elects to cancel a campaign:</p>

                      <ul className="list-disc pl-6 space-y-2">
                        <li>
                          Previously distributed rewards remain non-refundable
                        </li>
                        <li>Outstanding invoices must be settled</li>
                        <li>
                          Remaining eligible balances may be refunded after
                          reconciliation
                        </li>
                      </ul>
                    </div>
                  )}

                  {/* PROCESSING */}
                  {section.id === "processing" && (
                    <p className="text-gray-700 dark:text-gray-300">
                      Approved refunds are typically processed within 15–30
                      business days, subject to financial reconciliation,
                      account verification, banking procedures, and applicable
                      regulations.
                    </p>
                  )}

                  {/* DISPUTES */}
                  {section.id === "disputes" && (
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                      <p>
                        Clients agree to contact Bling Tech Connect before
                        initiating any chargeback or payment dispute.
                      </p>

                      <p>Unauthorized chargebacks may result in:</p>

                      <ul className="list-disc pl-6 space-y-2">
                        <li>Account suspension</li>
                        <li>Service restrictions</li>
                        <li>Recovery of processing fees</li>
                        <li>Legal action where applicable</li>
                      </ul>
                    </div>
                  )}

                  {/* CHANGES */}
                  {section.id === "changes" && (
                    <p className="text-gray-700 dark:text-gray-300">
                      We may modify this Refund Policy at any time. Updates will
                      be posted on this page together with a revised "Last
                      Updated" date.
                    </p>
                  )}

                  {/* CONTACT */}
                  {section.id === "contact" && (
                    <div className="space-y-6">
                      <p className="text-gray-700 dark:text-gray-300">
                        For refund requests or reward fund settlement inquiries,
                        contact us:
                      </p>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex items-start gap-4 p-5 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-lg">
                          <Mail className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mt-1" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              Email
                            </p>
                            <a
                              href="mailto:support@blingreward.com"
                              className="text-indigo-600 dark:text-indigo-400 hover:underline"
                            >
                              support@blingreward.com
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-5 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-lg">
                          <MapPin className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mt-1" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              Address
                            </p>

                            <p className="text-gray-700 dark:text-gray-300">
                              Bling Tech Connect OPC Pvt Ltd
                              <br />
                              SENATE SPACE (INDIA) PRIVATE LIMITED, No. W-126,
                              3rd Floor, 3rd Avenue, Anna Nagar, Chennai –
                              600040, Tamil Nadu, India
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-5 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                        <p className="text-sm text-yellow-800 dark:text-yellow-200 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Refund requests must be submitted by authorized
                          representatives of the client organization.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-10 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Bling Tech Connect OPC Pvt Ltd. All
          rights reserved.
          <div className="mt-2">
            <Link
              to="/privacy-policy"
              className="text-indigo-600 dark:text-indigo-400 hover:underline mx-3"
            >
              Privacy Policy
            </Link>

            <span className="text-gray-400 dark:text-gray-600">•</span>

            <Link
              to="/terms-and-conditions"
              className="text-indigo-600 dark:text-indigo-400 hover:underline mx-3"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
