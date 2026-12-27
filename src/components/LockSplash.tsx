"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, HYPR_EASE } from "@/lib/gsap";
import { markDesktopUnlocked } from "@/lib/boot";

const PASSWORD_LENGTH = 8;
const KEYSTROKE_DELAYS = [220, 105, 90, 115, 85, 95, 90, 105];

export default function LockSplash() {
  const [visible, setVisible] = useState(true);
  const [dots, setDots] = useState(0);
  const [authenticated, setAuthenticated] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const unlockingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const unlockNow = useCallback(
    (instant = false) => {
      if (unlockingRef.current) return;
      unlockingRef.current = true;
      clearAllTimers();
      setAuthenticated(true);

      const finish = () => {
        document.body.style.overflow = "";
        setVisible(false);
      };

      if (instant || !overlayRef.current || !fieldRef.current) {
        markDesktopUnlocked();
        finish();
        return;
      }

      // Brief unlock pulse, then melt blur away and trigger Navbar + Dock + Hero boot
      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.to(fieldRef.current, {
        scale: 0.86,
        opacity: 0,
        duration: 0.26,
        ease: HYPR_EASE,
      })
        .call(() => markDesktopUnlocked(), [], "-=0.06")
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: HYPR_EASE,
          },
          "-=0.16",
        );
    },
    [clearAllTimers],
  );

  const runLockSequence = useCallback(() => {
    clearAllTimers();
    unlockingRef.current = false;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || window.scrollY > 360) {
      markDesktopUnlocked();
      setVisible(false);
      return;
    }

    setDots(0);
    setAuthenticated(false);
    setVisible(true);
    document.body.style.overflow = "hidden";

    // Reset overlay & field visuals cleanly on replay
    window.requestAnimationFrame(() => {
      if (overlayRef.current) {
        gsap.set(overlayRef.current, { opacity: 1 });
      }
      if (fieldRef.current) {
        gsap.fromTo(
          fieldRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.22, ease: HYPR_EASE },
        );
      }
    });

    // Type password dots at realistic mechanical cadence
    let elapsed = 0;
    for (let i = 0; i < PASSWORD_LENGTH; i++) {
      elapsed += KEYSTROKE_DELAYS[i] ?? 70;
      const count = i + 1;
      const tid = window.setTimeout(() => {
        if (!unlockingRef.current) {
          setDots(count);
        }
      }, elapsed);
      timersRef.current.push(tid);
    }

    // Submit & unlock right after final dot
    const authTid = window.setTimeout(() => {
      if (!unlockingRef.current) {
        setAuthenticated(true);
      }
    }, elapsed + 140);
    timersRef.current.push(authTid);

    const unlockTid = window.setTimeout(() => {
      unlockNow(false);
    }, elapsed + 310);
    timersRef.current.push(unlockTid);
  }, [clearAllTimers, unlockNow]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => runLockSequence());
    const onLockEvent = () => runLockSequence();
    window.addEventListener("portfolio:lock-screen", onLockEvent);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("portfolio:lock-screen", onLockEvent);
      clearAllTimers();
      document.body.style.overflow = "";
    };
  }, [clearAllTimers, runLockSequence]);

  // Allow Enter / Escape / click to skip straight into desktop immediately
  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === "Escape" || event.key === " ") {
        event.preventDefault();
        setDots(PASSWORD_LENGTH);
        unlockNow(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, unlockNow]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Unlocking desktop session"
      onClick={() => {
        setDots(PASSWORD_LENGTH);
        unlockNow(false);
      }}
      className="lock-splash fixed inset-0 z-[70] flex cursor-pointer flex-col items-center justify-center bg-bg-deep/45 px-4 backdrop-blur-[38px] backdrop-brightness-75 select-none"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Subtle session identity above the Omarchy lock input */}
        <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-card-foreground/85">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 text-primary"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M8 1.8 14 13.6 8 10.6 2 13.6 8 1.8Z" strokeLinejoin="round" />
          </svg>
          <span>moudjib@arch</span>
        </div>

        {/* Exact Omarchy LockView.qml password field geometry (381 x 67, 3px outline) */}
        <div
          ref={fieldRef}
          className={`flex h-[67px] w-[min(381px,calc(100vw-2rem))] items-center justify-center rounded-[6px] border-[3px] bg-card/85 px-5 backdrop-blur-md transition-colors duration-150 will-change-transform ${
            authenticated ? "border-status-live" : "border-card-foreground/80"
          }`}
        >
          {dots === 0 ? (
            <span className="flex items-center gap-1.5 font-mono text-[15px] tracking-wide text-muted-foreground">
              <span>Enter Password</span>
              <span
                aria-hidden="true"
                className="terminal-cursor inline-block h-4 w-[2px] bg-card-foreground/80"
              />
            </span>
          ) : (
            <div
              className="flex items-center justify-center gap-2.5"
              aria-hidden="true"
            >
              {Array.from({ length: dots }).map((_, idx) => (
                <span
                  key={idx}
                  className={`inline-block h-2.5 w-2.5 rounded-full transition-colors duration-150 ${
                    authenticated ? "bg-status-live" : "bg-card-foreground"
                  }`}
                />
              ))}
              {!authenticated ? (
                <span className="terminal-cursor ml-0.5 inline-block h-4 w-[2px] bg-primary" />
              ) : null}
            </div>
          )}
        </div>

        <p className="font-mono text-[10px] tracking-wider text-muted-foreground/80 uppercase">
          {authenticated ? "session unlocked" : "authenticating · click to skip"}
        </p>
      </div>
    </div>
  );
}
