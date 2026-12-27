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
  const visitedRef = useRef<Set<number>>(new Set([0]));
  const spawnTimelinesRef = useRef<gsap.core.Timeline[]>([]);
  const wheelLockedUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    const getPanelTargets = (panel: HTMLElement) => {
      const header = panel.querySelector<HTMLElement>("section > div:first-child");
      const panes = Array.from(
        panel.querySelectorAll<HTMLElement>(".hypr-pane, .hypr-pane-static"),
      );
      return { header, panes };
    };

    const prepareUnvisitedPanels = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const panels = trackRef.current?.querySelectorAll<HTMLElement>(".ws-panel");
      if (!panels) return;

      panels.forEach((panel, i) => {
        if (i === 0 || visitedRef.current.has(i) || reduced) return;
        const { header, panes } = getPanelTargets(panel);
        if (header) gsap.set(header, { opacity: 0, y: -8 });
        if (panes.length > 0) gsap.set(panes, { opacity: 0, scale: 0.78 });
      });
    };

    const clearAllPanelInlineStyles = () => {
      spawnTimelinesRef.current.forEach((tl) => tl.kill());
      spawnTimelinesRef.current = [];
      const panels = trackRef.current?.querySelectorAll<HTMLElement>(".ws-panel");
      if (!panels) return;
      panels.forEach((panel, i) => {
        if (i === 0) return;
        const { header, panes } = getPanelTargets(panel);
        if (header) gsap.set(header, { clearProps: "transform,opacity" });
        if (panes.length > 0) gsap.set(panes, { clearProps: "transform,opacity" });
      });
    };

    const spawnWorkspaceOnce = (idx: number) => {
      if (idx === 0 || visitedRef.current.has(idx)) return;
      visitedRef.current.add(idx);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const panels = trackRef.current?.querySelectorAll<HTMLElement>(".ws-panel");
      const panel = panels?.[idx];
      if (!panel) return;

      const { header, panes } = getPanelTargets(panel);
      if (reduced) {
        if (header) gsap.set(header, { clearProps: "transform,opacity" });
        if (panes.length > 0) gsap.set(panes, { clearProps: "transform,opacity" });
        return;
      }

      const tl = gsap.timeline({
        delay: 0.14,
        onComplete: () => {
          if (header) gsap.set(header, { clearProps: "transform,opacity" });
          if (panes.length > 0) gsap.set(panes, { clearProps: "transform,opacity" });
        },
      });
      spawnTimelinesRef.current.push(tl);

      if (header) {
        tl.fromTo(
          header,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.28, ease: HYPR_EASE },
          0,
        );
      }

      if (panes.length === 0) return;

      // Measure relative layout of panes to eject each window from its neighbor's direction (Super+Enter split feel)
      const firstTop = panes[0].offsetTop;

      panes.forEach((pane, i) => {
        if (i === 0) {
          // First window pops in cleanly from center
          tl.fromTo(
            pane,
            { scale: 0.72, opacity: 0, x: 0, y: 0, transformOrigin: "center center" },
            {
              scale: 1,
              opacity: 1,
              duration: 0.34,
              ease: "back.out(1.22)",
            },
            0.04,
          );
          return;
        }

        const isLowerRow = pane.offsetTop - firstTop > 40;
        const startOffset = 0.04 + i * 0.095;

        if (isLowerRow) {
          // Lower-row windows shoot downward out of the row above
          tl.fromTo(
            pane,
            {
              y: -38,
              x: 0,
              scaleX: 0.9,
              scaleY: 0.72,
              opacity: 0,
              transformOrigin: "center top",
            },
            {
              y: 0,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              duration: 0.36,
              ease: "back.out(1.2)",
            },
            startOffset,
          );
        } else {
          // Same-row windows shoot rightward out of the window to their left
          tl.fromTo(
            pane,
            {
              x: -44,
              y: 0,
              scaleX: 0.76,
              scaleY: 0.92,
              opacity: 0,
              transformOrigin: "left center",
            },
            {
              x: 0,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              duration: 0.36,
              ease: "back.out(1.2)",
            },
            startOffset,
          );
        }
      });
    };

    const updateOffscreenPanels = (activeIdx: number) => {
      const panels = trackRef.current?.querySelectorAll<HTMLElement>(".ws-panel");
      if (!panels) return;
      panels.forEach((panel, i) => {
        // Keep backdrop-filter active only on the currently visible workspace to cut GPU blur load ~3x
        const offscreen = i !== activeIdx;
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
        slideTweenRef.current = gsap.to(track, {
          x: targetX,
          duration: 0.44,
          ease: HYPR_EASE,
          overwrite: true,
        });
      }

      spawnWorkspaceOnce(idx);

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
        wheelLockedUntilRef.current = now + 440;
        goToIndex(next, { updateHash: true });
      }
    };

    const onLockReplay = () => {
      if (!mq.matches) return;
      visitedRef.current = new Set([0]);
      goToIndex(0, { updateHash: false, instant: true });
      prepareUnvisitedPanels();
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
        prepareUnvisitedPanels();
        emitWorkspace(currentIndexRef.current);
      } else {
        registerDiscreteDesktop(null);
        slideTweenRef.current?.kill();
        gsap.set(track, { clearProps: "transform" });
        clearAllPanelInlineStyles();
        track.querySelectorAll<HTMLElement>(".ws-panel").forEach((panel) => {
          panel.removeAttribute("data-ws-offscreen");
        });
      }
    };

    applyMode();
    mq.addEventListener("change", applyMode);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);
    window.addEventListener("portfolio:lock-screen", onLockReplay);

    return () => {
      mq.removeEventListener("change", applyMode);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("portfolio:lock-screen", onLockReplay);
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      slideTweenRef.current?.kill();
      clearAllPanelInlineStyles();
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
