// src/pages/Contact.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from "lucide-react";
import CTASection from "../components/CTASection";
import PageHeader from "../components/ui/PageHeader";
import { Helmet } from "react-helmet-async";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const WHATSAPP_NUMBER = "917871190213";

const PRODUCT_OPTIONS = [
  { value: "blingtech", label: "blingtech — Enterprise Tech & Custom Solutions" },
  { value: "blingReward", label: "blingReward — Loyalty & Rewards Platform" },
  { value: "Genunitys", label: "Genunitys — Brand Protection & Traceability" },
  { value: "Quickcommerce", label: "Quickcommerce — Quick Commerce Growth" },
];

function generateUniqueLeadId(productTitle) {
  const cleanTitle = (productTitle || "blingtech").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  const timestamp = Date.now().toString().slice(-6);
  const rand = Math.floor(100 + Math.random() * 900);
  return `FORM-${cleanTitle}-${timestamp}${rand}`;
}

function buildWhatsAppMessage(data, leadId) {
  const lines = [
    `*[CRM FORM LEAD] - ${data.productTitle}*`,
    `*Unique ID:* ${leadId}`,
    `*Title:* ${data.productTitle}`,
    `*Full Name:* ${data.name}`,
    `*Email:* ${data.email}`,
    `*Phone:* ${data.phone}`,
    `*Company:* ${data.company || "N/A"}`,
    `*Message:* ${data.message}`,
    `*Source:* Website Contact Form`,
  ];
  return lines.join("\n");
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialProductParam = searchParams.get("product") || "";
  const matchedProduct =
    PRODUCT_OPTIONS.find(
      (opt) => opt.value.toLowerCase() === initialProductParam.toLowerCase(),
    )?.value || "blingtech";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    productTitle: matchedProduct,
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [lastLeadId, setLastLeadId] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const leadId = generateUniqueLeadId(formData.productTitle);
    const messageText = buildWhatsAppMessage(formData, leadId);
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageText,
    )}`;

    try {
      await fetch(`${BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, leadId }),
      });
    } catch (err) {
      // Proceed with WhatsApp handoff even if email backend is unavailable
    } finally {
      setLastLeadId(leadId);
      setWhatsappUrl(waLink);
      setSubmitted(true);
      setFormData({
        productTitle: matchedProduct,
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
      setLoading(false);
      window.open(waLink, "_blank", "noopener,noreferrer");
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "support@blingreward.com",
      link: "mailto:support@blingreward.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 7871190213",
      link: "tel:+917871190213",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value:
        "Awfis Olympia Crystal, 11-14, Thiru Vi Ka Industrial Estate, Saidapet, Chennai – 600 032, Tamil Nadu, India",
      link: "https://www.google.com/maps/search/?api=1&query=Awfis%20Olympia%20Crystal%2C%2011-14%2C%20Thiru%20Vi%20Ka%20Industrial%20Estate%2C%20Saidapet%2C%20Chennai%2C%20Tamil%20Nadu%20600032",
    },
  ];

  const faqs = [
    {
      question: "How are QR codes secured?",
      answer:
        "We generate encrypted, non-replicable QR codes tied to specific SKUs that can’t be reused or cloned successfully.",
    },
    {
      question: "How long does implementation take?",
      answer:
        "Most solutions are live within 2–6 weeks depending on complexity. This includes QR setup, integration, testing, and team training. We offer phased rollouts for minimal disruption.",
    },
    {
      question: "Do customers need an app to verify products?",
      answer:
        "No — customers scan with any phone camera or QR reader. Interactions happen via web, WhatsApp, or SMS — no downloads required.",
    },
    {
      question: "How does payout work?",
      answer:
        "Cashback and rewards are processed through trusted UPI/payment integrations with transparent messaging and traceable workflows.",
    },
    {
      question: "What support do you provide after launch?",
      answer:
        "24/7 technical support, dedicated account manager, monthly performance reviews, free updates, and training sessions. Our AMS (Application Management Services) ensures long-term reliability.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Contact Bling Tech Connect | Business Technology Solutions
        </title>

        <meta
          name="description"
          content="Contact Bling Tech Connect for custom software development, RFID solutions, digital warranty platforms, and business automation technologies."
        />

        <meta
          name="keywords"
          content="contact bling tech connect, software solutions company contact, RFID solutions provider contact, enterprise software services"
        />

        <link rel="canonical" href="https://blingtechconnect.com/contact" />
      </Helmet>
      <div className="min-h-screen bg-surface">
        {/* Hero */}
        <PageHeader
          icon={Mail}
          eyebrow="We're Here to Help"
          title="Get in"
          highlight="Touch"
          subtitle="Have questions about brand protection, traceability, loyalty, or any of our solutions? Our team is ready to assist."
          crumbs={[{ label: "Contact" }]}
        />

        {/* Contact Information */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={idx}
                    href={info.link}
                    className="group bg-linear-to-br from-canvas-alt to-surface rounded-2xl p-8 shadow-soft border border-line hover:shadow-lift hover:border-line transition-all duration-300 text-center flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                    whileHover={{ y: -8 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-surface-2 flex items-center justify-center mb-6 group-hover:bg-surface-2 transition-colors">
                      <Icon className="w-8 h-8 text-accent-copy" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {info.title}
                    </h3>
                    <p className="text-accent-copy font-medium group-hover:text-accent-copy transition-colors">
                      {info.value}
                    </p>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-canvas-alt to-surface">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-foreground mb-12 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Send Us a Message
            </motion.h2>

            <motion.form
              onSubmit={handleSubmit}
              className="bg-surface rounded-3xl shadow-2xl shadow-indigo-900/10 p-8 md:p-12 border border-line ring-1 ring-line"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Product / Title for CRM */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Product / Solution Title *
                </label>
                <select
                  name="productTitle"
                  value={formData.productTitle}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-line rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-line outline-none transition text-base bg-surface"
                >
                  {PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border border-line rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-line outline-none transition text-base"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border border-line rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-line outline-none transition text-base"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Company */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border border-line rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-line outline-none transition text-base"
                  placeholder="Your Company Name"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-line rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-line outline-none transition text-base"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Message */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-5 py-4 border border-line rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-line outline-none transition text-base resize-none"
                  placeholder="Tell us about your brand protection needs, project scope, or any questions..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading || submitted}
                className={`w-full py-4 px-8 rounded-xl font-bold text-lg shadow-md transition-all flex items-center justify-center gap-3 ${
                  loading
                    ? "bg-surface text-foreground cursor-wait"
                    : submitted
                      ? "bg-green-600 text-white cursor-default"
                      : "bg-linear-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl"
                }`}
                whileHover={!loading && !submitted ? { scale: 1.02 } : {}}
                whileTap={!loading && !submitted ? { scale: 0.98 } : {}}
              >
                {loading ? (
                  "Sending..."
                ) : submitted ? (
                  <>
                    <CheckCircle2 className="w-6 h-6" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" />
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-status-green font-semibold">
                      Thank you! Your enquiry (ID: {lastLeadId}) is ready.
                    </p>
                    <p className="text-xs text-muted mt-1">
                      If WhatsApp did not open automatically, click below to send your details to +91 78711 90213.
                    </p>
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send via WhatsApp (+91 78711 90213)
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
          <div className="max-w-3xl mx-auto mt-6 px-2">
            <p className="text-sm text-muted text-center leading-relaxed">
              By submitting this form, you agree to receive marketing
              communications via WhatsApp, Email, SMS, or RCS. You can opt out
              anytime.
            </p>
          </div>
        </section>

        {/* Google Map Section */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-foreground mb-10 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Find Us on the Map
            </motion.h2>

            <motion.div
              className="w-full h-105 rounded-2xl overflow-hidden shadow-xl border border-line"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <iframe
                title="Bling Tech Connect"
                src="https://www.google.com/maps?q=Awfis%20Olympia%20Crystal%2C%2011-14%2C%20Thiru%20Vi%20Ka%20Industrial%20Estate%2C%20Saidapet%2C%20Chennai%2C%20Tamil%20Nadu%20600032&output=embed"
                width="1200"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

            <p className="text-center text-muted mt-6">
              Awfis Olympia Crystal, 11-14, Thiru Vi Ka Industrial Estate, Saidapet, Chennai – 600 032, Tamil Nadu, India
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-canvas-alt">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-foreground mb-12 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Frequently Asked Questions
            </motion.h2>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <motion.div
                  key={idx}
                  className="bg-surface rounded-xl shadow-sm border border-line overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center font-medium text-lg text-foreground hover:bg-canvas-alt transition"
                  >
                    {faq.question}
                    {openFaq === idx ? (
                      <ChevronUp className="w-6 h-6 text-accent-copy" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-muted" />
                    )}
                  </button>

                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-foreground leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {/* <CTASection
        headline="Ready to Get Started?"
        subtext="Whether it's brand protection, loyalty, traceability, or custom development — let's discuss your needs."
        primaryCta="Schedule a Demo"
        secondaryCta="Send Message"
        primaryLink="/contact"
        secondaryLink="/contact"
      /> */}
      </div>
    </>
  );
}
