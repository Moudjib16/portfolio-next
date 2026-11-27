"use client";

import { useEffect } from "react";
import { ScrollTrigger, MOTION_OK } from "@/lib/gsap";

/**
 * Page-level scroll plumbing.
 *
 * CSS `scroll-behavior: smooth` is deliberately not used: ScrollTrigger jumps
 * the scroll position while it re-measures (on load, font load and resize,
 * including the mobile address bar), and a smooth jump makes every reveal fire
 * late. In-page links get their smooth scroll here instead.
 */
export default function PageScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: matchMedia(MOTION_OK).matches ? "smooth" : "auto", block: "start" });
      history.pushState(null, "", `#${id}`);
      // Move focus for keyboard and screen-reader users without a second jump.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);

    // Web fonts change line breaks a little; measure the triggers again once they are in.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
