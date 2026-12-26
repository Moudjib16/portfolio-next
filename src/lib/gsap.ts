"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Exact cubic-bezier evaluator so GSAP tweens use the identical curves
 * configured in Hyprland's looknfeel.lua.
 */
function createCubicBezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const sampleX = (u: number) => ((1 - 3 * x2 + 3 * x1) * u + (3 * x2 - 6 * x1)) * u * u + 3 * x1 * u;
  const sampleY = (u: number) => ((1 - 3 * y2 + 3 * y1) * u + (3 * y2 - 6 * y1)) * u * u + 3 * y1 * u;
  const sampleDX = (u: number) => (3 * (1 - 3 * x2 + 3 * x1) * u + 2 * (3 * x2 - 6 * x1)) * u + 3 * x1;

  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;

    let u = t;
    for (let i = 0; i < 6; i++) {
      const err = sampleX(u) - t;
      const d = sampleDX(u);
      if (Math.abs(err) < 1e-6) break;
      if (Math.abs(d) < 1e-6) break;
      u -= err / d;
    }

    if (u < 0 || u > 1) {
      let lo = 0;
      let hi = 1;
      u = t;
      for (let i = 0; i < 12; i++) {
        const val = sampleX(u);
        if (val < t) lo = u;
        else hi = u;
        u = 0.5 * (lo + hi);
      }
    }

    return sampleY(u);
  };
}

// Hyprland curves from Omarchy looknfeel.lua:
// easeOutQuint = bezier(0.23, 1, 0.32, 1)
// quick        = bezier(0.15, 0, 0.1, 1)
// almostLinear = bezier(0.5, 0.5, 0.75, 1.0)
export const HYPR_EASE = createCubicBezier(0.23, 1, 0.32, 1);
export const HYPR_QUICK = createCubicBezier(0.15, 0, 0.1, 1);
export const HYPR_ALMOST_LINEAR = createCubicBezier(0.5, 0.5, 0.75, 1.0);

// Timings aligned with Omarchy Hyprland animation speeds (tenths of a second)
export const HYPR_WIN_IN = 0.38;      // windowsIn (popin 87%, easeOutQuint)
export const HYPR_WIN_OUT = 0.14;     // windowsOut (popin 87%, linear)
export const HYPR_WORKSPACE = 0.4;    // workspaces (slide, speed 4, easeOutQuint)
export const HYPR_MENU = 0.32;        // omarchy-menu (popin 60%, easeOutQuint)
export const HYPR_FAST = 0.28;
export const HYPR_WINDOW = HYPR_WIN_IN;

export { gsap, ScrollTrigger, useGSAP };
