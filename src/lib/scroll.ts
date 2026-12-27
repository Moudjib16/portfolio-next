"use client";

import { gsap, HYPR_EASE, type ScrollTrigger } from "@/lib/gsap";

export const WORKSPACE_IDS = [
  "top",
  "about",
  "experience",
  "projects",
  "labs",
  "skills",
  "education",
  "contact",
] as const;

export type WorkspaceId = (typeof WORKSPACE_IDS)[number];

interface HorizontalController {
  trigger: ScrollTrigger;
  ids: readonly string[];
}

let horizontalController: HorizontalController | null = null;
let activeScrollTween: gsap.core.Tween | null = null;
let cancelListenersAttached = false;

export function registerHorizontalDesktop(
  trigger: ScrollTrigger | null,
  ids: readonly string[] = WORKSPACE_IDS,
) {
  horizontalController = trigger ? { trigger, ids } : null;
}

export function isHorizontalDesktopActive(): boolean {
  return horizontalController !== null;
}

export function getCurrentWorkspaceIndex(): number {
  if (!horizontalController) return 0;
  const { trigger, ids } = horizontalController;
  return Math.round(trigger.progress * (ids.length - 1));
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getLayoutOffsetTop(element: HTMLElement): number {
  let y = 0;
  let current: HTMLElement | null = element;
  while (current) {
    y += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return y;
}

function cancelActiveScroll() {
  if (activeScrollTween) {
    activeScrollTween.kill();
    activeScrollTween = null;
    window.dispatchEvent(new CustomEvent("portfolio:nav-jump-end"));
  }
  detachCancelListeners();
}

function onCancelKey(event: KeyboardEvent) {
  if (
    event.key === "ArrowUp" ||
    event.key === "ArrowDown" ||
    event.key === "PageUp" ||
    event.key === "PageDown" ||
    event.key === "Home" ||
    event.key === "End" ||
    event.key === " "
  ) {
    cancelActiveScroll();
  }
}

function attachCancelListeners() {
  if (cancelListenersAttached || typeof window === "undefined") return;
  cancelListenersAttached = true;
  window.addEventListener("wheel", cancelActiveScroll, { passive: true });
  window.addEventListener("touchstart", cancelActiveScroll, { passive: true });
  window.addEventListener("keydown", onCancelKey);
}

function detachCancelListeners() {
  if (!cancelListenersAttached || typeof window === "undefined") return;
  cancelListenersAttached = false;
  window.removeEventListener("wheel", cancelActiveScroll);
  window.removeEventListener("touchstart", cancelActiveScroll);
  window.removeEventListener("keydown", onCancelKey);
}

const NAV_OFFSET = 56;

function resolveWorkspaceTargetY(sectionId: string): number | null {
  if (!horizontalController) return null;
  const { trigger, ids } = horizontalController;
  let idx = ids.indexOf(sectionId);
  if (idx === -1 && sectionId.startsWith("project-")) {
    idx = ids.indexOf("projects");
  }
  if (idx === -1) return null;

  const progress = ids.length <= 1 ? 0 : idx / (ids.length - 1);
  return Math.round(trigger.start + progress * (trigger.end - trigger.start));
}

export function smoothScrollToId(
  targetId: string,
  options?: { navSectionId?: string; updateHash?: boolean },
) {
  if (typeof window === "undefined") return;

  const navSectionId = options?.navSectionId ?? (targetId === "top" ? "" : targetId);
  const updateHash = options?.updateHash ?? true;

  let targetY: number | null = resolveWorkspaceTargetY(
    options?.navSectionId ?? targetId,
  );

  if (targetY === null) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    targetY = Math.min(maxScroll, Math.max(0, getLayoutOffsetTop(target) - NAV_OFFSET));
  }

  cancelActiveScroll();
  window.dispatchEvent(
    new CustomEvent("portfolio:nav-jump", {
      detail: { id: navSectionId, targetId },
    }),
  );

  const finish = () => {
    activeScrollTween = null;
    detachCancelListeners();
    window.scrollTo(0, targetY);
    if (updateHash && window.history?.replaceState) {
      window.history.replaceState(
        null,
        "",
        targetId === "top" ? window.location.pathname : `#${targetId}`,
      );
    }
    window.dispatchEvent(new CustomEvent("portfolio:nav-jump-end"));
  };

  if (prefersReducedMotion() || Math.abs(window.scrollY - targetY) < 4) {
    finish();
    return;
  }

  attachCancelListeners();
  const state = { y: window.scrollY };
  const distance = Math.abs(targetY - state.y);
  const duration = Math.min(0.75, Math.max(0.4, distance / 4600));

  activeScrollTween = gsap.to(state, {
    y: targetY,
    duration,
    ease: HYPR_EASE,
    onUpdate: () => {
      window.scrollTo(0, Math.round(state.y));
    },
    onComplete: finish,
  });
}

export function smoothScrollToTop() {
  smoothScrollToId("top", { navSectionId: "", updateHash: true });
}

export function stepWorkspace(delta: -1 | 1) {
  if (!horizontalController) return;
  const { ids } = horizontalController;
  const current = getCurrentWorkspaceIndex();
  const next = Math.min(ids.length - 1, Math.max(0, current + delta));
  if (next === current) return;
  const nextId = ids[next];
  if (nextId === "top") {
    smoothScrollToTop();
  } else {
    smoothScrollToId(nextId);
  }
}
