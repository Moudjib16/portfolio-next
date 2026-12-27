"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  DEFAULT_THEME,
  getThemeMeta,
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

  return `polygon(${tl.toFixed(3)}% 0%, ${tr.toFixed(3)}% 0%, ${br.toFixed(3)}% 100%, ${bl.toFixed(3)}% 100%)`;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const WALLPAPER_FILTERS: Record<ThemeId, string> = {
  "tokyo-night": "saturate(1.05) brightness(0.78)",
  "matte-black": "contrast(1.08) brightness(0.82)",
  vantablack: "contrast(1.1) brightness(0.92)",
  everforest: "saturate(1.0) brightness(0.56) contrast(1.08)",
};

export default function HyprlandWallpaper() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const incomingRef = useRef<HTMLDivElement>(null);
  const revealTweenRef = useRef<gsap.core.Tween | null>(null);
  const transitionIdRef = useRef(0);

  const [displayedTheme, setDisplayedTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [incomingTheme, setIncomingTheme] = useState<ThemeId | null>(null);
  const displayedThemeRef = useRef<ThemeId>(DEFAULT_THEME);
  const incomingThemeRef = useRef<ThemeId | null>(null);

  // Sync with any theme restored by layout.tsx init script on mount & softly preload other wallpapers
  useEffect(() => {
    const initial = readDomTheme();
    displayedThemeRef.current = initial;
    if (initial !== DEFAULT_THEME) {
      const raf = window.requestAnimationFrame(() => setDisplayedTheme(initial));
      return () => window.cancelAnimationFrame(raf);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const theme of OMARCHY_THEMES) {
        const img = new window.Image();
        img.decoding = "async";
        img.src = theme.wallpaper;
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  // Listen for theme change requests and play Omarchy's 840ms slanted diagonal wipe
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

    const handleRequest = (event: Event) => {
      const requested = (event as CustomEvent<{ theme?: string }>).detail?.theme;
      if (!isThemeId(requested)) return;
      if (requested === displayedThemeRef.current && incomingThemeRef.current === null) return;

      const reqId = ++transitionIdRef.current;

      if (prefersReducedMotion()) {
        revealTweenRef.current?.kill();
        displayedThemeRef.current = requested;
        incomingThemeRef.current = null;
        setIncomingTheme(null);
        setDisplayedTheme(requested);
        commitDomTheme(requested);
        return;
      }

      const startReveal = () => {
        if (transitionIdRef.current !== reqId) return;
        revealTweenRef.current?.kill();
        incomingThemeRef.current = requested;
        setIncomingTheme(requested);

        // Wait one frame for the incoming layer to mount with initial center slit clip-path
        window.requestAnimationFrame(() => {
          if (transitionIdRef.current !== reqId) return;
          const el = incomingRef.current;
          if (!el) {
            displayedThemeRef.current = requested;
            incomingThemeRef.current = null;
            setDisplayedTheme(requested);
            setIncomingTheme(null);
            commitDomTheme(requested);
            return;
          }

          el.style.clipPath = buildSlantedClip(0);
          commitDomTheme(requested);

          const state = { progress: 0 };
          revealTweenRef.current = gsap.to(state, {
            progress: 1,
            duration: 0.84, // Exact Omarchy Background.qml duration (840ms)
            ease: "power3.out", // Exact Omarchy Easing.OutCubic
            onUpdate: () => {
              el.style.clipPath = buildSlantedClip(state.progress);
            },
            onComplete: () => {
              if (transitionIdRef.current !== reqId) return;
              displayedThemeRef.current = requested;
              incomingThemeRef.current = null;
              setDisplayedTheme(requested);
              setIncomingTheme(null);
            },
          });
        });
      };

      // Gate reveal on incoming wallpaper decode (with 180ms grace fallback like Background.qml)
      let started = false;
      const runOnce = () => {
        if (started) return;
        started = true;
        startReveal();
      };

      const graceTimer = window.setTimeout(runOnce, 180);
      const loader = new window.Image();
      loader.onload = () => {
        window.clearTimeout(graceTimer);
        runOnce();
      };
      loader.onerror = () => {
        window.clearTimeout(graceTimer);
        runOnce();
      };
      loader.src = getThemeMeta(requested).wallpaper;
    };

    window.addEventListener("portfolio:request-theme", handleRequest);
    return () => {
      window.removeEventListener("portfolio:request-theme", handleRequest);
      revealTweenRef.current?.kill();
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
            duration: 0.52,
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

  const displayedMeta = getThemeMeta(displayedTheme);
  const incomingMeta = incomingTheme ? getThemeMeta(incomingTheme) : null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div ref={parallaxRef} className="absolute -inset-y-8 inset-x-0 will-change-transform">
        {/* Base wallpaper layer */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${displayedMeta.wallpaper}")`,
            filter: WALLPAPER_FILTERS[displayedTheme],
          }}
        />

        {/* Incoming wallpaper layer revealed via Omarchy's slanted diagonal center-out wipe */}
        {incomingMeta && incomingTheme ? (
          <div
            ref={incomingRef}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-[clip-path]"
            style={{
              backgroundImage: `url("${incomingMeta.wallpaper}")`,
              filter: WALLPAPER_FILTERS[incomingTheme],
              clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
            }}
          />
        ) : null}
      </div>

      {/* Light readability gradient so the wallpaper breathes cleanly through blurred frosted windows */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in srgb, var(--bg-deep) 34%, transparent) 0%, color-mix(in srgb, var(--background) 14%, transparent) 22%, color-mix(in srgb, var(--background) 44%, transparent) 65%, color-mix(in srgb, var(--bg-deep) 68%, transparent) 100%)",
        }}
      />
    </div>
  );
}
