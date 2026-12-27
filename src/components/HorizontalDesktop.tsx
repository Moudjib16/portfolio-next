"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { registerHorizontalDesktop, WORKSPACE_IDS } from "@/lib/scroll";

interface HorizontalDesktopProps {
  children: ReactNode;
}

export default function HorizontalDesktop({ children }: HorizontalDesktopProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): vertical wheel continuously slides Hyprland workspaces horizontally
      mm.add("(min-width: 1024px)", () => {
        const wrapper = wrapperRef.current;
        const track = trackRef.current;
        if (!wrapper || !track) return;

        const panels = gsap.utils.toArray<HTMLElement>(".ws-panel", track);
        if (panels.length <= 1) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let lastIndex = -1;

        const tween = gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 40px",
            end: () => `+=${Math.round((panels.length - 1) * window.innerWidth * 0.85)}`,
            pin: true,
            scrub: reducedMotion ? false : 0.45,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                WORKSPACE_IDS.length - 1,
                Math.max(0, Math.round(self.progress * (WORKSPACE_IDS.length - 1))),
              );
              const id = WORKSPACE_IDS[idx];
              if (idx !== lastIndex) {
                lastIndex = idx;
              }
              window.dispatchEvent(
                new CustomEvent("portfolio:workspace-change", {
                  detail: { index: idx, id, progress: self.progress },
                }),
              );
            },
          },
        });

        const st = tween.scrollTrigger ?? null;
        registerHorizontalDesktop(st, WORKSPACE_IDS);

        return () => {
          registerHorizontalDesktop(null);
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => {
        registerHorizontalDesktop(null);
        mm.revert();
      };
    },
    { scope: wrapperRef },
  );

  return (
    <div
      ref={wrapperRef}
      className="relative lg:h-[calc(100svh-2.5rem)] lg:w-full lg:overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex flex-col will-change-transform lg:h-full lg:w-max lg:flex-row"
      >
        {children}
      </div>
    </div>
  );
}
