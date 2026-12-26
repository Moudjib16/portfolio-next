"use client";

import { gsap, HYPR_EASE } from "@/lib/gsap";

let activeScrollTween: gsap.core.Tween | null = null;
let cancelListenersAttached = false;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Computes an element's true document Y offset without being skewed by CSS
 * transform: scale(...) on reveal wrappers.
 */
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
  const target = document.getElementById(targetId);
  if (!target) return;

  const navSectionId = options?.navSectionId ?? targetId;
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
      window.history.replaceState(null, "", `#${targetId}`);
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
  const duration = Math.min(0.78, Math.max(0.42, distance / 4200));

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
  if (typeof window === "undefined") return;
  cancelActiveScroll();
  window.dispatchEvent(new CustomEvent("portfolio:nav-jump", { detail: { id: "" } }));

  const finish = () => {
    activeScrollTween = null;
    detachCancelListeners();
    window.scrollTo(0, 0);
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    window.dispatchEvent(new CustomEvent("portfolio:nav-jump-end"));
  };

  if (prefersReducedMotion() || window.scrollY < 4) {
    finish();
    return;
  }

  attachCancelListeners();
  const state = { y: window.scrollY };
  const duration = Math.min(0.75, Math.max(0.42, state.y / 4200));

  activeScrollTween = gsap.to(state, {
    y: 0,
    duration,
    ease: HYPR_EASE,
    onUpdate: () => {
      window.scrollTo(0, Math.round(state.y));
    },
    onComplete: finish,
  });
}
