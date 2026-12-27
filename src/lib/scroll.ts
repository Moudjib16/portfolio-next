"use client";

import { gsap, HYPR_EASE } from "@/lib/gsap";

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

interface DiscreteDesktopController {
  goToIndex: (index: number, options?: { updateHash?: boolean }) => void;
  getIndex: () => number;
  ids: readonly string[];
}

let desktopController: DiscreteDesktopController | null = null;
let activeScrollTween: gsap.core.Tween | null = null;
let cancelListenersAttached = false;

export function registerDiscreteDesktop(controller: DiscreteDesktopController | null) {
  desktopController = controller;
}

export function isHorizontalDesktopActive(): boolean {
  return desktopController !== null;
}

export function getCurrentWorkspaceIndex(): number {
  return desktopController ? desktopController.getIndex() : 0;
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

export function smoothScrollToId(
  targetId: string,
  options?: { navSectionId?: string; updateHash?: boolean },
) {
  if (typeof window === "undefined") return;

  // Desktop discrete Hyprland workspace slide (Option A)
  if (desktopController) {
    const lookup = options?.navSectionId || targetId;
    let idx = desktopController.ids.indexOf(lookup);
    if (idx === -1 && targetId.startsWith("project-")) {
      idx = desktopController.ids.indexOf("projects");
    }
    if (idx !== -1) {
      desktopController.goToIndex(idx, { updateHash: options?.updateHash ?? true });
      return;
    }
  }

  // Mobile / tablet vertical smooth scroll fallback
  const target = document.getElementById(targetId);
  if (!target) return;

  const navSectionId = options?.navSectionId ?? (targetId === "top" ? "" : targetId);
  const updateHash = options?.updateHash ?? true;

  cancelActiveScroll();
  window.dispatchEvent(
    new CustomEvent("portfolio:nav-jump", {
      detail: { id: navSectionId, targetId },
    }),
  );

  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const targetY = Math.min(maxScroll, Math.max(0, getLayoutOffsetTop(target) - NAV_OFFSET));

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
  if (desktopController) {
    desktopController.goToIndex(0, { updateHash: true });
    return;
  }
  smoothScrollToId("top", { navSectionId: "", updateHash: true });
}

export function stepWorkspace(delta: -1 | 1) {
  if (!desktopController) return;
  const current = desktopController.getIndex();
  const next = Math.min(desktopController.ids.length - 1, Math.max(0, current + delta));
  if (next === current) return;
  desktopController.goToIndex(next, { updateHash: true });
}
