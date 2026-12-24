import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { qcFaqs } from "../../data/quickCommerce";
import SectionHeading from "../ui/SectionHeading";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-surface">
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="FAQ" title="Questions," highlight="answered" />
        <div className="divide-y divide-line rounded-2xl border border-line bg-surface shadow-sm">
          {qcFaqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-foreground">{f.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-accent-copy transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-6 -mt-1 text-muted leading-relaxed">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
