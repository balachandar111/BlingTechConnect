import { useRef } from "react";

/**
 * Card with a soft glow that follows the cursor.
 * Pass `as` to render a Link etc., and `dark` for use on dark surfaces.
 */
export default function SpotlightCard({
  as: Tag = "div",
  dark = false,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      className={`spotlight ${dark ? "spotlight-dark" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
