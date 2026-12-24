import Reveal from "./Reveal";

/** Consistent eyebrow + title + subtitle used by every section. */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  light = false,
  className = "",
}) {
  const center = align === "center";
  return (
    <Reveal
      className={`mb-12 lg:mb-16 max-w-3xl ${center ? "text-center mx-auto" : ""} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${
            light
              ? "border-white/15 bg-white/5 text-brand-copy"
              : "border-line bg-surface-2 text-accent-copy"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-brand-300" : "bg-brand-500"}`} />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-5 text-3xl sm:text-4xl lg:text-[2.9rem] font-bold leading-[1.1] ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span className={light ? "gradient-text-glow" : "gradient-text"}>{highlight}</span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-lg leading-relaxed ${light ? "text-muted" : "text-muted"}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
