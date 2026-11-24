import { icons } from "@/lib/icons";

/** A tool name with its brand icon, or a lamp dot when no icon exists. */
export default function Tech({ name }: { name: string }) {
  const icon = icons[name];
  return (
    <span className="tech">
      {icon ? (
        <svg
          className="tech-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          style={icon.color ? { fill: icon.color } : undefined}
        >
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="tech-dot" aria-hidden="true" />
      )}
      {name}
    </span>
  );
}
