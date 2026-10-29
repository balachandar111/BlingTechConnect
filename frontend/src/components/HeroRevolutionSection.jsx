import Reveal from "./ui/Reveal";

const keywords = [
  "QR Authentication",
  "Track & Trace",
  "Anti-Counterfeiting",
  "Loyalty & Rewards",
  "Digital Warranty",
  "RFID Inventory",
  "AI Chatbot",
  "Retail Intelligence",
  "ERP Integration",
  "Custom Apps",
];

/** Statement band: the brand promise + a pausable marquee of capabilities. */
export default function HeroRevolutionSection() {
  const loop = [...keywords, ...keywords];
  return (
    <section className="bg-slate-50 border-y border-slate-200/70 py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold leading-tight tracking-tight text-slate-900">
            Revolutionize Your Brand’s{" "}
            <span className="gradient-text">Product Trust, Traceability</span> &amp;{" "}
            <span className="gradient-text">Engagement</span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Secure your supply chain, engage customers, and build loyalty with a
            next-gen QR product intelligence and rewards platform.
          </p>
        </Reveal>
      </div>

      <div
        className="marquee mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
        aria-hidden
      >
        <div className="marquee-track gap-3 pr-3">
          {loop.map((k, i) => (
            <span
              key={i}
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              {k}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
