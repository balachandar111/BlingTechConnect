// HeroCarousel.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Slide data – customize images & content here
const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070",
    title: "Secure Your Products",
    subtitle:
      "Advanced anti-counterfeiting & brand protection powered by intelligent QR & NFC",
    ctaText: "Get Started",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1586528116022-7ea0c0f0b2f9?auto=format&fit=crop&q=80&w=2070",
    title: "End-to-End Traceability",
    subtitle:
      "Track every step — from factory floor to customer’s hand with full visibility",
    ctaText: "Request Demo",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1556740714-a8395b3a74dd?auto=format&fit=crop&q=80&w=2070",
    title: "Engage & Reward Customers",
    subtitle:
      "Turn scans into loyalty — personalized rewards, gamification & insights",
    ctaText: "Book Consultation",
    ctaLink: "/contact?type=consultation",
  },
];

const slideDuration = 6000; // 6 seconds

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, slideDuration);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  const currentSlide = slides[currentIndex];

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-gray-900">
      {/* Background Images with cross-fade */}
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={currentIndex}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${currentSlide.image})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-10 lg:px-16 py-20">
        <div className="max-w-3xl">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-7 md:space-y-10 text-white"
            >
              <motion.h1
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{
                  duration: 1.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.1,
                }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight overflow-hidden"
              >
                {currentSlide.title}
              </motion.h1>

              <motion.p
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{
                  duration: 1.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.4,
                }}
                className="text-lg sm:text-xl md:text-2xl text-gray-200 font-light max-w-2xl overflow-hidden"
              >
                {currentSlide.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-5 pt-6"
              >
                <a
                  href={currentSlide.ctaLink}
                  className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
                >
                  {currentSlide.ctaText}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href="/products"
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 border-2 border-white/40 text-white font-semibold text-lg rounded-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Learn More
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? "bg-indigo-500 scale-125 shadow-lg shadow-indigo-500/40"
                : "bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Arrows – desktop only */}
      <div className="hidden lg:flex absolute inset-y-0 left-8 items-center z-20">
        <button
          onClick={prevSlide}
          className="p-4 rounded-full bg-black/30 text-white hover:bg-black/50 backdrop-blur-sm transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
      </div>

      <div className="hidden lg:flex absolute inset-y-0 right-8 items-center z-20">
        <button
          onClick={nextSlide}
          className="p-4 rounded-full bg-black/30 text-white hover:bg-black/50 backdrop-blur-sm transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
