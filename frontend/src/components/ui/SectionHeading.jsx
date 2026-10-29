import Reveal from "./Reveal";

/** Consistent eyebrow + title + subtitle used by every home section. */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  light = false,
}) {
  const center = align === "center";
  return (
    <Reveal
      className={`mb-14 lg:mb-16 ${center ? "text-center mx-auto" : ""} max-w-3xl`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
            light ? "text-indigo-200" : "text-indigo-600"
          }`}
        >
          <span className={`h-px w-6 ${light ? "bg-indigo-300" : "bg-indigo-500"}`} />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            light ? "text-indigo-100" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
