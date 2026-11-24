"use client";

import { useEffect } from "react";
import { initMotion } from "@/lib/motion";

/** Starts every animation once fonts are ready, and reverts them on unmount. */
export default function Motion() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) cleanup = initMotion(document.body);
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
  return null;
}
