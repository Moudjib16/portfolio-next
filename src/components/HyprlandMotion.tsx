"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface HyprlandMotionProps {
  children: ReactNode;
  className?: string;
}

export default function HyprlandMotion({ children, className }: HyprlandMotionProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = gsap.utils.toArray<HTMLElement>(".hypr-reveal", scopeRef.current);
        if (targets.length === 0) return;

        // Fast, elastic pop-in window appearance
        gsap.set(targets, { opacity: 0, scale: 0.84, y: 12, transformOrigin: "center center" });

        const revealBatch = (batch: Element[]) => {
          gsap.to(batch, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.32,
            ease: "back.out(1.16)",
            stagger: 0.03,
            overwrite: true,
            clearProps: "transform,opacity",
          });
        };

        ScrollTrigger.batch(targets, {
          start: "top 92%",
          end: "bottom 8%",
          once: true,
          interval: 0.06,
          onEnter: revealBatch,
          onEnterBack: revealBatch,
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  // Immediately reveal any target section when jumped to via Navbar or Command Palette
  useEffect(() => {
    const onNavJump = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string; targetId?: string }>).detail;
      const targetId = detail?.targetId || detail?.id;
      if (!targetId) return;

      const el = document.getElementById(targetId);
      if (!el) return;

      const toReveal = new Set<HTMLElement>();
      const ancestor = el.closest<HTMLElement>(".hypr-reveal");
      if (ancestor) toReveal.add(ancestor);
      el.querySelectorAll<HTMLElement>(".hypr-reveal").forEach((node) => toReveal.add(node));

      if (toReveal.size > 0) {
        gsap.to(Array.from(toReveal), {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.28,
          ease: "back.out(1.16)",
          stagger: 0.03,
          overwrite: true,
          clearProps: "transform,opacity",
        });
      }
    };

    window.addEventListener("portfolio:nav-jump", onNavJump);
    return () => window.removeEventListener("portfolio:nav-jump", onNavJump);
  }, []);

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
