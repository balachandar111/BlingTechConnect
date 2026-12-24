import { qcProcess } from "../../data/quickCommerce";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";

export default function ProcessSteps({ bg = "bg-canvas-alt" }) {
  return (
    <section className={`py-20 lg:py-24 px-5 sm:px-8 lg:px-12 ${bg}`}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Process"
          title="From audit to"
          highlight="scale"
          subtitle="A repeatable five-step cycle that keeps every platform improving week after week."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {qcProcess.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl bg-surface border border-line p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-surface-2 text-accent-copy">
                    <Icon name={s.icon} className="w-5 h-5" />
                  </span>
                  <span className="text-3xl font-extrabold text-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
