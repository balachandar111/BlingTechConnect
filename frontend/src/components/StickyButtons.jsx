import React, { useState, useEffect } from "react";
import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const StickyButtons = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContactClick = () => {
    navigate("/contact");
  };

  const handleTawkClick = () => {
    if (window.Tawk_API && window.Tawk_API.maximize) {
      window.Tawk_API.maximize();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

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

  return (
    <div
      className={`fixed bottom-6 right-6 flex flex-col gap-4 z-50 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <button
        onClick={handleContactClick}
        className="bg-blue-600 text-[#fffbe9] p-3 rounded-full shadow-lg hover:bg-white hover:text-blue-600 transition-colors duration-300"
        title="Get in Touch"
      >
        <Mail className="h-6 w-6" />
      </button>

      <a
        href="https://wa.me/916374055932?text=Hello%20,%20I%20would%20like%20to%20inquire%20about%20your%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 text-[#fffbe9] p-3 rounded-full shadow-lg hover:bg-white hover:text-green-400 transition-colors duration-300 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        title="Message us on WhatsApp"
      >
        <FaWhatsapp className="h-6 w-6" />
      </a>

      <button
        onClick={handleTawkClick}
        className="bg-blue-600 text-[#fffbe9] p-3 rounded-full shadow-lg hover:bg-white hover:text-blue-500 transition-colors duration-300"
        title="Live Chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      <button
        onClick={scrollToTop}
        className="bg-blue-600 text-[#fffbe9] p-3 rounded-full shadow-lg hover:bg-white hover:text-blue-500 transition-colors duration-300"
        title="Scroll to Top"
      >
        <ArrowUp className="h-6 w-6" />
      </button>
    </div>
  );
};

export default StickyButtons;
