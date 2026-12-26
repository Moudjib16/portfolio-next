"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Hyprland-inspired smooth deceleration curve (crisp, zero cartoon bounce).
export const HYPR_EASE = "expo.out";
export const HYPR_FAST = 0.36;
export const HYPR_WINDOW = 0.58;

export { gsap, ScrollTrigger, useGSAP };
