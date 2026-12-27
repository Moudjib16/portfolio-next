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

// Lightweight per-theme tint scrims (replaces expensive per-pixel CSS filter: brightness/saturate/contrast)
const WALLPAPER_SCRIMS: Record<ThemeId, string> = {
  "tokyo-night": "rgba(14, 14, 22, 0.24)",
  "matte-black": "rgba(8, 8, 8, 0.22)",
  vantablack: "rgba(0, 0, 0, 0.12)",
  everforest: "rgba(23, 28, 31, 0.44)",
};

export default function HyprlandWallpaper() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const incomingRef = useRef<HTMLDivElement>(null);
  const activeAnimRef = useRef<Animation | null>(null);
  const themeCommitTimerRef = useRef<number | null>(null);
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

  // Preload & pre-decode all 4 wallpapers softly in background so theme switches never stall
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const theme of OMARCHY_THEMES) {
        const img = new window.Image();
        img.decoding = "async";
        img.src = theme.wallpaper;
        img.decode?.().catch(() => {});
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  // Compositor-accelerated WAAPI slanted diagonal wipe (off main thread, zero per-frame JS clipPath updates)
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

      if (themeCommitTimerRef.current !== null) {
        window.clearTimeout(themeCommitTimerRef.current);
        themeCommitTimerRef.current = null;
      }

      if (prefersReducedMotion()) {
        activeAnimRef.current?.cancel();
        displayedThemeRef.current = requested;
        incomingThemeRef.current = null;
        setIncomingTheme(null);
        setDisplayedTheme(requested);
        commitDomTheme(requested);
        return;
      }

      const startReveal = () => {
        if (transitionIdRef.current !== reqId) return;
        activeAnimRef.current?.cancel();
        incomingThemeRef.current = requested;
        setIncomingTheme(requested);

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

          const startPoly = buildSlantedClip(0);
          const endPoly = buildSlantedClip(1);

          // Flip CSS palette slightly after wipe starts so frame 0 launches with zero style-recalc hitch
          themeCommitTimerRef.current = window.setTimeout(() => {
            if (transitionIdRef.current === reqId) {
              commitDomTheme(requested);
            }
          }, 110);

          const anim = el.animate([{ clipPath: startPoly }, { clipPath: endPoly }], {
            duration: 580,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          });
          activeAnimRef.current = anim;

          anim.onfinish = () => {
            if (transitionIdRef.current !== reqId) return;
            displayedThemeRef.current = requested;
            incomingThemeRef.current = null;
            setDisplayedTheme(requested);
            setIncomingTheme(null);
          };
        });
      };

      let started = false;
      const runOnce = () => {
        if (started) return;
        started = true;
        startReveal();
      };

      const graceTimer = window.setTimeout(runOnce, 160);
      const loader = new window.Image();
      loader.decoding = "async";
      loader.onload = () => {
        window.clearTimeout(graceTimer);
        if (loader.decode) {
          loader.decode().finally(runOnce);
        } else {
          runOnce();
        }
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
      activeAnimRef.current?.cancel();
      if (themeCommitTimerRef.current !== null) {
        window.clearTimeout(themeCommitTimerRef.current);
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

  const displayedMeta = getThemeMeta(displayedTheme);
  const incomingMeta = incomingTheme ? getThemeMeta(incomingTheme) : null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
      style={{ contain: "strict" }}
    >
      <div ref={parallaxRef} className="absolute -inset-y-8 inset-x-0 will-change-transform">
        {/* Base wallpaper layer (zero live CSS filter for GPU speed) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("${displayedMeta.wallpaper}")`,
          }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: WALLPAPER_SCRIMS[displayedTheme] }}
          />
        </div>

        {/* Incoming wallpaper layer revealed via GPU WAAPI slanted diagonal center-out wipe */}
        {incomingMeta && incomingTheme ? (
          <div
            ref={incomingRef}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-[clip-path]"
            style={{
              backgroundImage: `url("${incomingMeta.wallpaper}")`,
              clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
            }}
          >
            <div
              className="absolute inset-0"
              style={{ backgroundColor: WALLPAPER_SCRIMS[incomingTheme] }}
            />
          </div>
        ) : null}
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
