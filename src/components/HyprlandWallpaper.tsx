"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function HyprlandWallpaper() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!imgRef.current) return;
        gsap.fromTo(
          imgRef.current,
          { yPercent: 0, scale: 1.06 },
          {
            yPercent: -5,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: wrapRef },
  );

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Real Omarchy Tokyo Night wallpaper (1-winding-road.webp), smoothly adapting to active theme */}
      <div
        ref={imgRef}
        className="absolute -inset-y-8 inset-x-0 bg-cover bg-center bg-no-repeat transition-[filter] duration-500 will-change-transform"
        style={{
          backgroundImage: 'url("/wallpapers/winding-road.webp")',
          filter: "var(--wallpaper-filter)",
        }}
      />

      {/* Subtle readability gradient so the top bar stays legible and lower sections stay crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in srgb, var(--bg-deep) 42%, transparent) 0%, color-mix(in srgb, var(--background) 28%, transparent) 18%, color-mix(in srgb, var(--background) 62%, transparent) 62%, color-mix(in srgb, var(--bg-deep) 82%, transparent) 100%)",
        }}
      />
    </div>
  );
}
