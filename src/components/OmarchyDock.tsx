"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Command, Home, Layers, Mail, Terminal } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { isDesktopUnlocked } from "@/lib/boot";
import { gsap, useGSAP } from "@/lib/gsap";
import { UI_COPY, useLocale } from "@/lib/i18n";
import { smoothScrollToId, smoothScrollToTop } from "@/lib/scroll";
import {
  DEFAULT_THEME,
  getThemeMeta,
  OMARCHY_THEMES,
  readDomTheme,
  requestOmarchyTheme,
  type ThemeId,
} from "@/lib/themes";

function subscribeTheme(onStoreChange: () => void): () => void {
  const onEvent = () => onStoreChange();
  window.addEventListener("portfolio:theme-changed", onEvent);
  window.addEventListener("storage", onEvent);
  return () => {
    window.removeEventListener("portfolio:theme-changed", onEvent);
    window.removeEventListener("storage", onEvent);
  };
}

export default function OmarchyDock() {
  const locale = useLocale();
  const copy = UI_COPY[locale].dock;
  const theme = useSyncExternalStore(
    subscribeTheme,
    readDomTheme,
    () => DEFAULT_THEME as ThemeId,
  );
  const themeMeta = getThemeMeta(theme);

  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const dock = dockRef.current;
        if (!dock) return;

        const slideUp = () => {
          gsap.fromTo(
            dock,
            { y: 48, scale: 0.92, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.5,
              delay: 0.06,
              ease: "back.out(1.18)",
              clearProps: "transform,opacity",
            },
          );
        };

        const hideForLock = () => {
          gsap.set(dock, { y: 48, scale: 0.92, opacity: 0 });
        };

        if (isDesktopUnlocked()) {
          slideUp();
        } else {
          hideForLock();
        }

        window.addEventListener("portfolio:desktop-unlocked", slideUp);
        window.addEventListener("portfolio:lock-screen", hideForLock);
        return () => {
          window.removeEventListener("portfolio:desktop-unlocked", slideUp);
          window.removeEventListener("portfolio:lock-screen", hideForLock);
        };
      });
      return () => mm.revert();
    },
    { scope: dockRef },
  );

  const copyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  const focusTerminal = () => {
    smoothScrollToId("about");
    window.setTimeout(() => {
      const input = document.getElementById("arch-shell-input");
      if (input instanceof HTMLInputElement) {
        input.focus({ preventScroll: true });
      }
    }, 520);
  };

  const cycleTheme = () => {
    const idx = OMARCHY_THEMES.findIndex((item) => item.id === theme);
    const next = OMARCHY_THEMES[(idx + 1) % OMARCHY_THEMES.length].id;
    requestOmarchyTheme(next);
  };

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  const itemClass =
    "group relative inline-flex h-8 w-8 items-center justify-center rounded-[5px] border border-transparent text-card-foreground transition-[transform,color,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-primary/50 hover:bg-secondary/80 hover:text-primary focus-visible:border-primary";
  const tooltipClass =
    "pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[4px] border border-border bg-bg-deep/95 px-2 py-0.5 font-mono text-[10px] text-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-30 hidden justify-center md:flex">
      <nav
        ref={dockRef}
        aria-label="Quick dock"
        className="omarchy-dock pointer-events-auto flex items-center gap-1 rounded-[6px] border border-border/80 bg-bg-deep/78 px-2 py-1.5 backdrop-blur-md will-change-transform"
      >
        <button type="button" onClick={smoothScrollToTop} aria-label={copy.home} className={itemClass}>
          <Home className="h-4 w-4" aria-hidden="true" />
          <span className={tooltipClass}>{copy.home}</span>
        </button>

        <button
          type="button"
          onClick={() => smoothScrollToId("projects")}
          aria-label={copy.projects}
          className={itemClass}
        >
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span className={tooltipClass}>{copy.projects}</span>
        </button>

        <button
          type="button"
          onClick={focusTerminal}
          aria-label={copy.terminal}
          className={itemClass}
        >
          <Terminal className="h-4 w-4" aria-hidden="true" />
          <span className={tooltipClass}>{copy.terminal}</span>
        </button>

        <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-border/80" />

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.github}
          className={itemClass}
        >
          <GitHubIcon className="h-4 w-4" />
          <span className={tooltipClass}>{copy.github}</span>
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.linkedin}
          className={itemClass}
        >
          <LinkedInIcon className="h-4 w-4" />
          <span className={tooltipClass}>{copy.linkedin}</span>
        </a>

        <button
          type="button"
          onClick={copyEmail}
          aria-label={copied ? copy.emailCopied : copy.copyEmail}
          className={itemClass}
        >
          {copied ? (
            <Check className="h-4 w-4 text-status-live" aria-hidden="true" />
          ) : (
            <Mail className="h-4 w-4" aria-hidden="true" />
          )}
          <span className={tooltipClass}>{copied ? copy.emailCopied : copy.copyEmail}</span>
        </button>

        <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-border/80" />

        <button type="button" onClick={cycleTheme} aria-label={copy.theme} className={itemClass}>
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded-full border border-foreground/30"
            style={{
              background: `linear-gradient(135deg, ${themeMeta.swatchAccent} 50%, ${themeMeta.swatchSecondary} 50%)`,
            }}
          />
          <span className={tooltipClass}>{copy.theme}</span>
        </button>

        <button type="button" onClick={openPalette} aria-label={copy.palette} className={itemClass}>
          <Command className="h-4 w-4" aria-hidden="true" />
          <span className={tooltipClass}>{copy.palette}</span>
        </button>
      </nav>
    </div>
  );
}
