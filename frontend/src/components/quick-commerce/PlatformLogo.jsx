/** Logo image, or a clean initials badge when we have no logo file. */
export default function PlatformLogo({ platform, className = "h-12" }) {
  if (platform.logo) {
    return <img src={platform.logo} alt={platform.name} className={`${className} object-contain`} />;
  }
  const initials = platform.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <span
      role="img"
      aria-label={platform.name}
      className="inline-grid place-items-center h-12 w-12 rounded-xl bg-linear-to-br from-indigo-600 to-blue-600 text-white font-extrabold"
    >
      {initials}
    </span>
  );
}
