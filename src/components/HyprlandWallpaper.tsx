"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  DEFAULT_THEME,
  isThemeId,
  OMARCHY_THEMES,
  readDomTheme,
  type ThemeId,
} from "@/lib/themes";

// Exact Omarchy Background.qml slanted diagonal center-out reveal polygon
function buildSlantedClip(progress: number): string {
  const slant = -0.18;
  const w = typeof window !== "undefined" ? window.innerWidth || 1440 : 1440;
  const h = typeof window !== "undefined" ? window.innerHeight || 900 : 900;
  const centerTop = w / 2 - (slant * h) / 2;
  const centerBottom = w / 2 + (slant * h) / 2;
  const reach = w / 2 + (Math.abs(slant) * h) / 2 + 12;
  const spread = reach * progress;

  const tl = ((centerTop - spread) / w) * 100;
  const tr = ((centerTop + spread) / w) * 100;
  const br = ((centerBottom + spread) / w) * 100;
  const bl = ((centerBottom - spread) / w) * 100;

  return `polygon(${tl.toFixed(2)}% 0%, ${tr.toFixed(2)}% 0%, ${br.toFixed(2)}% 100%, ${bl.toFixed(2)}% 100%)`;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const WALLPAPER_SCRIMS: Record<ThemeId, string> = {
  "tokyo-night": "rgba(14, 14, 22, 0.24)",
  "matte-black": "rgba(8, 8, 8, 0.22)",
  vantablack: "rgba(0, 0, 0, 0.12)",
  everforest: "rgba(23, 28, 31, 0.44)",
};

export default function HyprlandWallpaper() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Record<ThemeId, HTMLDivElement | null>>({
    "tokyo-night": null,
    "matte-black": null,
    vantablack: null,
    everforest: null,
  });

  const activeAnimRef = useRef<Animation | null>(null);
  const themeCommitRafRef = useRef<number | null>(null);
  const transitionIdRef = useRef(0);

  const [displayedTheme, setDisplayedTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [incomingTheme, setIncomingTheme] = useState<ThemeId | null>(null);
  const displayedThemeRef = useRef<ThemeId>(DEFAULT_THEME);
  const incomingThemeRef = useRef<ThemeId | null>(null);

  useEffect(() => {
    const initial = readDomTheme();
    displayedThemeRef.current = initial;
    if (initial !== DEFAULT_THEME) {
      const raf = window.requestAnimationFrame(() => setDisplayedTheme(initial));
      return () => window.cancelAnimationFrame(raf);
    }
  }, []);

  // Pre-decode all 4 compact 1920px wallpapers once so every switch is instant & GPU-resident
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const theme of OMARCHY_THEMES) {
        const img = new window.Image();
        img.decoding = "async";
        img.src = theme.wallpaper;
        img.decode?.().catch(() => {});
      }
    }, 500);
    return () => window.clearTimeout(timer);
  }, []);

  // Compositor-accelerated WAAPI slanted diagonal wipe across pre-mounted 1920px layers
  useEffect(() => {
    const commitDomTheme = (next: ThemeId) => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("omarchy-theme", next);
      } catch {
        // ignore storage errors in private browsing
      }
      window.dispatchEvent(new CustomEvent("portfolio:theme-changed"));
    };

    const setSwitchingFlag = (active: boolean) => {
      if (active) {
        document.documentElement.dataset.themeSwitching = "true";
      } else {
        delete document.documentElement.dataset.themeSwitching;
      }
    };

    const handleRequest = (event: Event) => {
      const requested = (event as CustomEvent<{ theme?: string }>).detail?.theme;
      if (!isThemeId(requested)) return;
      if (requested === displayedThemeRef.current && incomingThemeRef.current === null) return;

      const reqId = ++transitionIdRef.current;

      if (themeCommitRafRef.current !== null) {
        window.cancelAnimationFrame(themeCommitRafRef.current);
        themeCommitRafRef.current = null;
      }

      if (prefersReducedMotion()) {
        activeAnimRef.current?.cancel();
        setSwitchingFlag(false);
        displayedThemeRef.current = requested;
        incomingThemeRef.current = null;
        setIncomingTheme(null);
        setDisplayedTheme(requested);
        commitDomTheme(requested);
        return;
      }

      if (activeAnimRef.current) {
        activeAnimRef.current.cancel();
        activeAnimRef.current = null;
      }

      const el = layerRefs.current[requested];
      if (!el) {
        setSwitchingFlag(false);
        displayedThemeRef.current = requested;
        incomingThemeRef.current = null;
        setDisplayedTheme(requested);
        setIncomingTheme(null);
        commitDomTheme(requested);
        return;
      }

      // Pause glass re-blurring & bulk CSS color transitions during the diagonal wipe
      setSwitchingFlag(true);
      incomingThemeRef.current = requested;
      setIncomingTheme(requested);

      const startPoly = buildSlantedClip(0);
      const endPoly = buildSlantedClip(1);

      // Apply the new palette in one clean frame at the start of the wipe (no mid-animation stall)
      themeCommitRafRef.current = window.requestAnimationFrame(() => {
        themeCommitRafRef.current = null;
        if (transitionIdRef.current === reqId) {
          commitDomTheme(requested);
        }
      });

      const anim = el.animate([{ clipPath: startPoly }, { clipPath: endPoly }], {
        duration: 360,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      });
      activeAnimRef.current = anim;

      anim.onfinish = () => {
        if (transitionIdRef.current !== reqId) return;
        anim.cancel();
        el.style.clipPath = "";
        displayedThemeRef.current = requested;
        incomingThemeRef.current = null;
        setDisplayedTheme(requested);
        setIncomingTheme(null);
        setSwitchingFlag(false);
      };
    };

    window.addEventListener("portfolio:request-theme", handleRequest);
    return () => {
      window.removeEventListener("portfolio:request-theme", handleRequest);
      activeAnimRef.current?.cancel();
      setSwitchingFlag(false);
      if (themeCommitRafRef.current !== null) {
        window.cancelAnimationFrame(themeCommitRafRef.current);
      }
    };
  }, []);

  // Panoramic wallpaper parallax: slides with discrete Hyprland workspaces on desktop, vertical scrub on mobile
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = parallaxRef.current;
        if (!el) return;
        gsap.set(el, { xPercent: 2.5, yPercent: 0, scale: 1.08 });

        const onWorkspace = (event: Event) => {
          const progress = (event as CustomEvent<{ progress?: number }>).detail?.progress ?? 0;
          gsap.to(el, {
            xPercent: 2.5 - progress * 5,
            duration: 0.48,
            ease: "power3.out",
            overwrite: true,
          });
        };

        window.addEventListener("portfolio:workspace-change", onWorkspace);
        return () => window.removeEventListener("portfolio:workspace-change", onWorkspace);
      });

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        if (!parallaxRef.current) return;
        gsap.fromTo(
          parallaxRef.current,
          { xPercent: 0, yPercent: 0, scale: 1.06 },
          {
            xPercent: 0,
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
      style={{ contain: "strict" }}
    >
      <div ref={parallaxRef} className="absolute -inset-y-8 inset-x-0 will-change-transform">
        {OMARCHY_THEMES.map((themeItem) => {
          const isBase = themeItem.id === displayedTheme;
          const isIncoming = themeItem.id === incomingTheme;
          const isVisible = isBase || isIncoming;
          return (
            <div
              key={themeItem.id}
              ref={(node) => {
                layerRefs.current[themeItem.id] = node;
              }}
              className="absolute inset-0 overflow-hidden"
              style={{
                opacity: isVisible ? 1 : 0,
                zIndex: isIncoming ? 2 : isBase ? 1 : 0,
                pointerEvents: "none",
                willChange: isIncoming ? "clip-path" : "auto",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={themeItem.wallpaper}
                alt=""
                decoding="async"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ backgroundColor: WALLPAPER_SCRIMS[themeItem.id] }}
              />
            </div>
          );
        })}
      </div>

      {/* Light top-to-bottom readability scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10, 10, 16, 0.34) 0%, rgba(10, 10, 16, 0.14) 24%, rgba(10, 10, 16, 0.38) 72%, rgba(10, 10, 16, 0.6) 100%)",
        }}
      />
    </div>
  );
}
