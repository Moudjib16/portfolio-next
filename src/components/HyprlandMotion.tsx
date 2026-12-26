"use client";

import { useRef, type ReactNode } from "react";
import { gsap, HYPR_EASE, ScrollTrigger, useGSAP } from "@/lib/gsap";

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

        // Smooth Hyprland popin window appearance (matching Super+Esc popin feel)
        gsap.set(targets, { opacity: 0, scale: 0.82, transformOrigin: "center center" });

        ScrollTrigger.batch(targets, {
          start: "top 91%",
          once: true,
          interval: 0.06,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              scale: 1,
              duration: 0.52,
              ease: HYPR_EASE,
              stagger: 0.055,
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
