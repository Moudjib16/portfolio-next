"use client";

import { useRef, type ReactNode } from "react";
import { gsap, HYPR_EASE, HYPR_WINDOW, ScrollTrigger, useGSAP } from "@/lib/gsap";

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

        gsap.set(targets, { opacity: 0, y: 20, scale: 0.985 });

        ScrollTrigger.batch(targets, {
          start: "top 88%",
          once: true,
          interval: 0.08,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: HYPR_WINDOW,
              ease: HYPR_EASE,
              stagger: 0.06,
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
