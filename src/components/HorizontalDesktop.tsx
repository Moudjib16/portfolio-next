"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, HYPR_EASE } from "@/lib/gsap";
import { registerDiscreteDesktop, WORKSPACE_IDS } from "@/lib/scroll";

interface HorizontalDesktopProps {
  children: ReactNode;
}

export default function HorizontalDesktop({ children }: HorizontalDesktopProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const currentIndexRef = useRef(0);
  const slideTweenRef = useRef<gsap.core.Tween | null>(null);
  const wheelLockedUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    const updateOffscreenPanels = (activeIdx: number) => {
      const panels = trackRef.current?.querySelectorAll<HTMLElement>(".ws-panel");
      if (!panels) return;
      panels.forEach((panel, i) => {
        // Keep active workspace + immediate neighbors blurred so transitions stay seamless
        const offscreen = Math.abs(i - activeIdx) > 1;
        panel.setAttribute("data-ws-offscreen", offscreen ? "true" : "false");
      });
    };

    const emitWorkspace = (idx: number) => {
      const id = WORKSPACE_IDS[idx] ?? "top";
      const progress = WORKSPACE_IDS.length <= 1 ? 0 : idx / (WORKSPACE_IDS.length - 1);
      updateOffscreenPanels(idx);
      window.dispatchEvent(
        new CustomEvent("portfolio:workspace-change", {
          detail: { index: idx, id, progress },
        }),
      );
    };

    const goToIndex = (rawIndex: number, options?: { updateHash?: boolean; instant?: boolean }) => {
      const track = trackRef.current;
      if (!track) return;

      const idx = Math.min(WORKSPACE_IDS.length - 1, Math.max(0, rawIndex));
      currentIndexRef.current = idx;
      emitWorkspace(idx);

      const targetX = -idx * window.innerWidth;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const instant = options?.instant || reduced;

      slideTweenRef.current?.kill();

      if (instant) {
        gsap.set(track, { x: targetX });
      } else {
        // Exact Hyprland looknfeel.lua workspace slide: speed 4, easeOutQuint
        slideTweenRef.current = gsap.to(track, {
          x: targetX,
          duration: 0.44,
          ease: HYPR_EASE,
          overwrite: true,
        });
      }

      if (options?.updateHash !== false && window.history?.replaceState) {
        const id = WORKSPACE_IDS[idx];
        window.history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (!mq.matches) return;
      if (document.querySelector('[role="dialog"], .lock-splash')) return;
      if (event.ctrlKey || event.metaKey) return;

      const dominantDelta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (Math.abs(dominantDelta) < 2) return;

      // Allow internal scrolling inside a workspace only if that panel actually overflows
      const panels = trackRef.current?.querySelectorAll<HTMLElement>(".ws-panel");
      const activePanel = panels?.[currentIndexRef.current];
      if (activePanel && activePanel.scrollHeight > activePanel.clientHeight + 4) {
        const atTop = activePanel.scrollTop <= 1;
        const atBottom =
          activePanel.scrollTop + activePanel.clientHeight >= activePanel.scrollHeight - 2;
        if ((dominantDelta > 0 && !atBottom) || (dominantDelta < 0 && !atTop)) {
          return;
        }
      }

      event.preventDefault();

      const now = performance.now();
      if (now < wheelLockedUntilRef.current) {
        return;
      }

      wheelAccumRef.current += dominantDelta;
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 140);

      if (Math.abs(wheelAccumRef.current) < 28) {
        return;
      }

      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      const next = Math.min(
        WORKSPACE_IDS.length - 1,
        Math.max(0, currentIndexRef.current + dir),
      );

      if (next !== currentIndexRef.current) {
        // Cooldown prevents trackpad inertia from skipping multiple workspaces at once
        wheelLockedUntilRef.current = now + 440;
        goToIndex(next, { updateHash: true });
      }
    };

    const onResize = () => {
      if (!mq.matches || !trackRef.current) return;
      gsap.set(trackRef.current, { x: -currentIndexRef.current * window.innerWidth });
    };

    const applyMode = () => {
      const track = trackRef.current;
      if (!track) return;

      if (mq.matches) {
        window.scrollTo(0, 0);
        registerDiscreteDesktop({
          goToIndex: (idx, opts) => goToIndex(idx, opts),
          getIndex: () => currentIndexRef.current,
          ids: WORKSPACE_IDS,
        });
        gsap.set(track, { x: -currentIndexRef.current * window.innerWidth });
        emitWorkspace(currentIndexRef.current);
      } else {
        registerDiscreteDesktop(null);
        slideTweenRef.current?.kill();
        gsap.set(track, { clearProps: "transform" });
        track.querySelectorAll<HTMLElement>(".ws-panel").forEach((panel) => {
          panel.removeAttribute("data-ws-offscreen");
        });
      }
    };

    applyMode();
    mq.addEventListener("change", applyMode);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);

    return () => {
      mq.removeEventListener("change", applyMode);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      slideTweenRef.current?.kill();
      registerDiscreteDesktop(null);
    };
  }, []);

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
