"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, FINE_POINTER, MOTION_OK } from "@/lib/gsap";

/**
 * Pulls its child a little toward the pointer. The outer span listens and
 * never moves, so its box stays stable while the inner span is translated.
 */
export default function Magnetic({
  children,
  strength = 0.3,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
  innerClassName?: string;
}) {
  const outer = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const host = outer.current;
        const target = inner.current;
        if (!host || !target) return;

        const xTo = gsap.quickTo(target, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(target, "y", { duration: 0.5, ease: "power3.out" });

        const move = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * strength);
          yTo((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };

        host.addEventListener("pointermove", move);
        host.addEventListener("pointerleave", leave);
        return () => {
          host.removeEventListener("pointermove", move);
          host.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: outer },
  );

  return (
    <span ref={outer} className={`inline-flex ${className}`}>
      <span ref={inner} className={`inline-flex will-change-transform ${innerClassName}`}>
        {children}
      </span>
    </span>
  );
}
