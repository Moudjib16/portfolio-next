"use client";

let desktopUnlocked = false;

export function isDesktopUnlocked(): boolean {
  return desktopUnlocked;
}

export function markDesktopUnlocked() {
  desktopUnlocked = true;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio:desktop-unlocked"));
  }
}

export function requestLockReplay() {
  desktopUnlocked = false;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio:lock-screen"));
  }
}
