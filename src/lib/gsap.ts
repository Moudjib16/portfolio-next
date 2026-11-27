"use client";

/**
 * One place to register GSAP plugins. Import gsap and friends from here so
 * registration always happens before the first useGSAP call.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 0.9 });
}

/** Media queries shared by every animated component. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export { gsap, ScrollTrigger, Flip, SplitText, useGSAP };
