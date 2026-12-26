export default function HyprlandWallpaper() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Subtle theme-adaptive aurora glow */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 60% 48% at 72% 16%, color-mix(in srgb, var(--primary) 20%, transparent) 0%, transparent 68%)",
            "radial-gradient(ellipse 52% 44% at 22% 24%, color-mix(in srgb, var(--accent-rose) 12%, transparent) 0%, transparent 66%)",
            "radial-gradient(ellipse 70% 45% at 50% 100%, color-mix(in srgb, var(--primary) 10%, transparent) 0%, transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Layered dark mountain silhouettes inspired by Omarchy/Hyprland wallpapers */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="hypr-mtn-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--secondary)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--background)" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="hypr-mtn-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--card)" stopOpacity="0.78" />
            <stop offset="100%" stopColor="var(--background)" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="hypr-mtn-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--background)" stopOpacity="0.92" />
            <stop offset="100%" stopColor="var(--background)" stopOpacity="1" />
          </linearGradient>
        </defs>

        <path
          d="M0 640 L190 520 L380 595 L610 470 L840 575 L1080 465 L1290 545 L1440 495 L1440 900 L0 900 Z"
          fill="url(#hypr-mtn-far)"
        />
        <path
          d="M0 700 L240 585 L470 660 L720 560 L960 640 L1210 550 L1440 620 L1440 900 L0 900 Z"
          fill="url(#hypr-mtn-mid)"
        />
        <path
          d="M0 770 L280 680 L560 745 L870 665 L1160 735 L1440 675 L1440 900 L0 900 Z"
          fill="url(#hypr-mtn-near)"
        />
      </svg>

      {/* Subtle darkening scrim to preserve crisp text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in srgb, var(--background) 38%, transparent) 0%, color-mix(in srgb, var(--background) 62%, transparent) 55%, color-mix(in srgb, var(--background) 85%, transparent) 100%)",
        }}
      />
    </div>
  );
}
