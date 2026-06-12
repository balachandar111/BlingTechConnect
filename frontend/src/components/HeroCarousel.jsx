import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 0,
    image: "/assets/custom-digital-solutions-2.png",
    title: "Custom Digital Solutions",
    subtitle: "Build, automate & scale with custom software.",
    ctaText: "Get Started",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 1,
    image: "/assets/secure-your-product-light.png",
    title: "Secure Your Products",
    subtitle:
      "Advanced anti-counterfeiting & brand protection powered by intelligent QR & NFC",
    ctaText: "Get Started",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 2,
    image: "/assets/end-to-end-traceability.png",
    title: "End-to-End Traceability",
    subtitle:
      "Track every step — from factory floor to customer’s hand with full visibility",
    ctaText: "Request Demo",
    ctaLink: "/contact?type=demo",
  },
  {
    id: 3,
    image: "/assets/custom-reward.png",
    title: "Engage & Reward Customers",
    subtitle:
      "Turn scans into loyalty — personalized rewards, gamification & insights",
    ctaText: "Book Consultation",
    ctaLink: "/contact?type=consultation",
  },
];

const slideDuration = 6000;

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const heroRef = useRef(null);

  /* ---------------- Auto Slide ---------------- */

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, slideDuration);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentSlide = slides[currentIndex];

  /* ---------------- Mouse Parallax ---------------- */

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 60, damping: 20 });
  const springY = useSpring(y, { stiffness: 60, damping: 20 });

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;

    const mouseX = (e.clientX - innerWidth / 2) / innerWidth;
    const mouseY = (e.clientY - innerHeight / 2) / innerHeight;

    x.set(mouseX * 40);
    y.set(mouseY * 40);
  };

  /* ---------------- Scroll Parallax ---------------- */

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen flex items-center bg-white overflow-hidden"
    >
      {/* Container */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-20 lg:pl-32 lg:pr-32">
        {" "}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT TEXT */}
          <div className="max-w-xl">
            <div className="max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-7 md:space-y-9"
                >
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-3 px-5 py-2.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-full font-medium text-sm"
                  >
                    Smart Product Platform
                  </motion.div>

                  {/* Title */}
                  <motion.h1
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                    transition={{ duration: 1 }}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight text-gray-900"
                  >
                    {currentSlide.title}
                  </motion.h1>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                    transition={{ duration: 1.1, delay: 0.2 }}
                    className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed font-light max-w-xl"
                  >
                    {currentSlide.subtitle}
                  </motion.p>

                  {/* CTA Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-5 pt-4"
                  >
                    <a
                      href={currentSlide.ctaLink}
                      className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-indigo-600 to-blue-600 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.03]"
                    >
                      {currentSlide.ctaText}
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </a>

                    <a
                      href="/solutions"
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-gray-300 text-gray-800 font-semibold text-lg rounded-xl hover:bg-gray-100 transition-all"
                    >
                      Explore Solutions
                    </a>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            className="flex justify-center lg:justify-end"
            style={{ x: springX, y: springY }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={currentSlide.image}
                alt={currentSlide.title}
                initial={{ opacity: 0, x: 60, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.8 }}
                style={{ y: imageY }}
                className="w-full max-w-md lg:max-w-lg object-contain"
              />
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? "bg-linear-to-r from-indigo-500 to-blue-500 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Arrow Buttons */}
      <div className="hidden lg:flex absolute inset-y-0 left-8 items-center">
        <button
          onClick={prevSlide}
          className="p-4 rounded-full bg-white shadow-md hover:shadow-lg transition"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
      </div>

      <div className="hidden lg:flex absolute inset-y-0 right-8 items-center">
        <button
          onClick={nextSlide}
          className="p-4 rounded-full bg-white shadow-md hover:shadow-lg transition"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
    </section>
  );
}
