import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const StickyButtons = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleTawkClick = () => {
    if (window.Tawk_API && window.Tawk_API.maximize) {
      window.Tawk_API.maximize();
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 100);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Tawk.to live chat (unchanged behaviour: loaded once, widget hidden until clicked)
    if (!document.getElementById("tawk-script")) {
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_LoadStart = new Date();
      window.Tawk_API.onLoad = function () {
        if (window.Tawk_API.hideWidget) {
          window.Tawk_API.hideWidget();
        }
      };

      const s1 = document.createElement("script");
      s1.id = "tawk-script";
      s1.async = true;
      s1.src = "https://embed.tawk.to/69c0dec31a2dff1c38b5bb48/1jkcmcb1b";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");
      document.body.appendChild(s1);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const base =
    "group relative grid place-items-center w-12 h-12 rounded-full bg-white text-indigo-600 shadow-lg shadow-indigo-900/15 ring-1 ring-slate-200 hover:bg-indigo-600 hover:text-white hover:ring-indigo-600 hover:-translate-y-0.5 transition-all duration-200";

  const Tip = ({ children }) => (
    <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all">
      {children}
    </span>
  );

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-center gap-3">
      <button onClick={() => navigate("/contact")} className={base} aria-label="Get in touch">
        <Mail className="w-5 h-5" />
        <Tip>Get in touch</Tip>
      </button>

      <a
        href="https://wa.me/917871190213?text=Hello%20,%20I%20would%20like%20to%20inquire%20about%20your%20services"
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} hover:!bg-green-500 hover:!ring-green-500`}
        aria-label="Message us on WhatsApp"
      >
        <FaWhatsapp className="w-5 h-5" />
        <Tip>WhatsApp</Tip>
      </a>

      <button onClick={handleTawkClick} className={base} aria-label="Live chat">
        <MessageCircle className="w-5 h-5" />
        <Tip>Live chat</Tip>
      </button>

      <AnimatePresence>
        {isVisible && (
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10 }}
            className="group relative grid place-items-center w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-600/30 hover:-translate-y-0.5 transition-transform"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
            <Tip>Back to top</Tip>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StickyButtons;
