"use client";

import { useRef, type ReactNode } from "react";
import { gsap, HYPR_EASE, HYPR_WIN_IN, ScrollTrigger, useGSAP } from "@/lib/gsap";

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

        // Mirrors Hyprland windowsIn (popin 87% -> subtle scale pop + clean easeOutQuint)
        gsap.set(targets, { opacity: 0, y: 14, scale: 0.96 });

        ScrollTrigger.batch(targets, {
          start: "top 90%",
          once: true,
          interval: 0.06,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: HYPR_WIN_IN + 0.08,
              ease: HYPR_EASE,
              stagger: 0.05,
              overwrite: true,
              clearProps: "transform,opacity",
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
