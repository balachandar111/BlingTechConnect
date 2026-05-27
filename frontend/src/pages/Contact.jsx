// src/pages/Contact.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import CTASection from "../components/CTASection";
import { Helmet } from "react-helmet-async";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          message: "",
        });
      } else {
        setSuccess(false);
      }
    } catch (err) {
      setSubmitted(false);
    } finally {
      setLoading(false);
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
        "SENATE SPACE (INDIA) PRIVATE LIMITED, No. W-126, 3rd Floor, 3rd Avenue, Anna Nagar, Chennai – 600 040, Tamil Nadu, India,",
      link: "https://maps.app.goo.gl/ZeEkFMn7w3qwKE668",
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
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50">
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              <div className="inline-flex items-center gap-3 mb-6 px-6 py-2.5 bg-white/70 backdrop-blur-sm rounded-full text-indigo-700 font-medium border border-indigo-100 shadow-sm">
                <Mail className="w-5 h-5" />
                We're Here to Help
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
                Get in Touch
              </h1>

              <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
                Have questions about brand protection, traceability, loyalty, or
                any of our solutions? Our team is ready to assist.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={idx}
                    href={info.link}
                    className="group bg-linear-to-br from-gray-50 to-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 text-center flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.15 }}
                    whileHover={{ y: -8 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-6 group-hover:bg-indigo-100 transition-colors">
                      <Icon className="w-8 h-8 text-indigo-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {info.title}
                    </h3>
                    <p className="text-indigo-600 font-medium group-hover:text-indigo-700 transition-colors">
                      {info.value}
                    </p>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20 px-5 sm:px-8 lg:px-12 bg-linear-to-b from-gray-50 to-white">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Send Us a Message
            </motion.h2>

            <motion.form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition text-base"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition text-base"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Company */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition text-base"
                  placeholder="Your Company Name"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition text-base"
                  placeholder="Your phone Number"
                />
              </div>

              {/* Message */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition text-base resize-none"
                  placeholder="Tell us about your brand protection needs, project scope, or any questions..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading || submitted}
                className={`w-full py-4 px-8 rounded-xl font-bold text-lg shadow-md transition-all flex items-center justify-center gap-3 ${
                  loading
                    ? "bg-gray-400 text-gray-700 cursor-wait"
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
                  <motion.p
                    className="text-center text-green-600 font-medium mt-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    Thank you! We'll get back to you within 24 hours.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
          <div className="max-w-3xl mx-auto mt-6 px-2">
            <p className="text-sm text-gray-500 text-center leading-relaxed">
              By submitting this form, you agree to receive marketing
              communications via WhatsApp, Email, SMS, or RCS. You can opt out
              anytime.
            </p>
          </div>
        </section>

        {/* Google Map Section */}
        <section className="py-20 px-5 sm:px-8 lg:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-10 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Find Us on the Map
            </motion.h2>

            <motion.div
              className="w-full h-105 rounded-2xl overflow-hidden shadow-xl border border-gray-100"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <iframe
                title="Bling Tech Connect"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15544.681453342773!2d80.1994007261203!3d13.088387145270227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526424513aab9d%3A0x924a769fbc797c5b!2sSenate%20Space!5e0!3m2!1sen!2sin!4v1778238342687!5m2!1sen!2sin"
                width="1200"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

            <p className="text-center text-gray-600 mt-6">
              SENATE SPACE (INDIA) PRIVATE LIMITED, No. W-126, 3rd Floor, 3rd
              Avenue, Anna Nagar, Chennai – 600 040, Tamil Nadu, India,
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-5 sm:px-8 lg:px-12 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center"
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
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center font-medium text-lg text-gray-900 hover:bg-gray-50 transition"
                  >
                    {faq.question}
                    {openFaq === idx ? (
                      <ChevronUp className="w-6 h-6 text-indigo-600" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-500" />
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
                        <div className="px-6 pb-5 text-gray-700 leading-relaxed">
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
