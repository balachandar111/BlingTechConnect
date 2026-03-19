import React, { useState, useEffect } from "react";
import { ArrowUp, Mail } from "lucide-react";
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

  // Show buttons only after scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 flex flex-col gap-4 z-50 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Contact Button */}
      <button
        onClick={handleContactClick}
        className="bg-blue-600 text-[#fffbe9] p-3 rounded-full shadow-lg hover:bg-white hover:text-blue-600 transition-colors duration-300"
        title="Get in Touch"
      >
        <Mail className="h-6 w-6" />
      </button>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/916374055932?text=Hello%20,%20I%20would%20like%20to%20inquire%20about%20your%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 text-[#fffbe9] p-3 rounded-full shadow-lg hover:bg-white hover:text-green-400 transition-colors duration-300 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
"
        title="Message us on WhatsApp"
      >
        <FaWhatsapp className="h-6 w-6" />
      </a>

      {/* Scroll to Top Button */}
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
