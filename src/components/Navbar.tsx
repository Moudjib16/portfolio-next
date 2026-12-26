"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Menu, Palette, Terminal, X } from "lucide-react";
import { navCommands } from "@/data/profile";
import { gsap, HYPR_EASE, HYPR_WORKSPACE, ScrollTrigger, useGSAP } from "@/lib/gsap";

export const OMARCHY_THEMES = [
  { id: "tokyo-night", label: "tokyo" },
  { id: "catppuccin", label: "mocha" },
  { id: "rose-pine", label: "rosé" },
] as const;

export type ThemeId = (typeof OMARCHY_THEMES)[number]["id"];

function formatOmarchyClock(date: Date): string {
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Africa/Algiers",
  }).format(date);
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Algiers",
  }).format(date);
  return `${weekday} ${time}`;
}

function readDomTheme(): ThemeId {
  if (typeof document === "undefined") return "tokyo-night";
  const current = document.documentElement.dataset.theme;
  if (current === "tokyo-night" || current === "catppuccin" || current === "rose-pine") {
    return current;
  }
  return "tokyo-night";
}

function subscribeTheme(onStoreChange: () => void): () => void {
  const onEvent = () => onStoreChange();
  window.addEventListener("portfolio:theme-changed", onEvent);
  window.addEventListener("storage", onEvent);
  return () => {
    window.removeEventListener("portfolio:theme-changed", onEvent);
    window.removeEventListener("storage", onEvent);
  };
}

let cachedClock = "";
function getClockSnapshot(): string {
  const next = formatOmarchyClock(new Date());
  if (next !== cachedClock) {
    cachedClock = next;
  }
  return cachedClock;
}

function subscribeClock(onStoreChange: () => void): () => void {
  const timer = window.setInterval(onStoreChange, 30_000);
  return () => window.clearInterval(timer);
}

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, readDomTheme, () => "tokyo-night" as ThemeId);
  const clock = useSyncExternalStore(subscribeClock, getClockSnapshot, () => "");

  const applyTheme = useCallback((next: ThemeId) => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("omarchy-theme", next);
    } catch {
      // ignore storage errors in private browsing
    }
    window.dispatchEvent(new CustomEvent("portfolio:theme-changed"));
  }, []);

  useEffect(() => {
    const onThemeEvent = (event: Event) => {
      const requested = (event as CustomEvent<{ theme?: string }>).detail?.theme;
      if (requested === "tokyo-night" || requested === "catppuccin" || requested === "rose-pine") {
        applyTheme(requested);
      }
    };

    window.addEventListener("portfolio:set-theme", onThemeEvent);
    return () => window.removeEventListener("portfolio:set-theme", onThemeEvent);
  }, [applyTheme]);

  const cycleTheme = () => {
    const idx = OMARCHY_THEMES.findIndex((t) => t.id === theme);
    const next = OMARCHY_THEMES[(idx + 1) % OMARCHY_THEMES.length].id;
    applyTheme(next);
  };

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const sections = navCommands
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 18);

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 120) {
        setActiveId("");
        return;
      }

      if (viewportBottom >= docHeight - 40) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const offset = 112;
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }
      if (current) {
        setActiveId(current);
      }
    };

    const observer = new IntersectionObserver(
      () => {
        handleScroll();
      },
      { rootMargin: "-72px 0px -55% 0px", threshold: [0, 0.2, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Omarchy bar entrance + hairline scroll progress indicator
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".omarchy-bar", {
          y: -8,
          opacity: 0,
          duration: 0.36,
          ease: HYPR_EASE,
          clearProps: "transform,opacity",
        });

        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.2,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: headerRef },
  );

  // Hyprland workspace indicator slide (easeOutQuint, speed 4)
  useGSAP(
    () => {
      const indicator = indicatorRef.current;
      if (!indicator) return;

      const activeLink = activeId ? linkRefs.current[activeId] : null;
      if (!activeLink) {
        gsap.to(indicator, {
          opacity: 0,
          duration: 0.18,
          ease: HYPR_EASE,
          overwrite: true,
        });
        return;
      }

      gsap.to(indicator, {
        x: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
        duration: HYPR_WORKSPACE,
        ease: HYPR_EASE,
        overwrite: true,
      });
    },
    { dependencies: [activeId], scope: navRef },
  );

  useEffect(() => {
    const onResize = () => {
      const indicator = indicatorRef.current;
      const activeLink = activeId ? linkRefs.current[activeId] : null;
      if (indicator && activeLink) {
        gsap.set(indicator, {
          x: activeLink.offsetLeft,
          width: activeLink.offsetWidth,
        });
      }
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeId]);

  const triggerPalette = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40">
      <div
        className={`omarchy-bar relative transition-[background-color,border-color] duration-300 ${
          scrolled
            ? "border-b border-border/70 bg-bg-deep/82 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
        style={{ transitionTimingFunction: "var(--ease-hypr)" }}
      >
        <div className="mx-auto grid h-9 max-w-[1160px] grid-cols-[1fr_auto] items-center gap-2 px-3 sm:px-4 xl:grid-cols-[1fr_auto_1fr]">
          {/* Left: Omarchy glyph + Hyprland workspaces */}
          <div className="flex min-w-0 items-center gap-2.5">
            <a
              href="#top"
              onClick={() => setMobileOpen(false)}
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
            >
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
              <span>moudjib</span>
            </a>

            <span className="hidden h-3 w-px bg-border/80 lg:inline-block" aria-hidden="true" />

            <nav
              ref={navRef}
              aria-label="Primary"
              className="relative hidden items-center gap-0.5 lg:flex"
            >
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 rounded-[4px] bg-primary/18 opacity-0 will-change-transform"
              />
              {navCommands.map((item, idx) => {
                const isActive = activeId === item.id;
                const num = idx + 1;
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 inline-flex items-center gap-1 rounded-[4px] px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-card-foreground/75 hover:text-foreground"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={
                        isActive ? "font-semibold text-primary" : "text-muted-foreground"
                      }
                    >
                      {num}
                    </span>
                    <span className="hidden xl:inline">{item.label}</span>
                    <span className="xl:hidden">{item.label.slice(0, 5)}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Center: Omarchy shell clock (xl+ screens, matching shell.json center module) */}
          <div className="hidden items-center justify-center gap-2 font-mono text-[11px] text-foreground/90 xl:flex">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-status-live"
            />
            <span className="tabular-nums">{clock || "Constantine · DZ"}</span>
          </div>

          {/* Right: Theme switcher + Omarchy menu launcher */}
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`Switch Omarchy theme (current: ${theme})`}
              title="Switch Omarchy theme (Tokyo Night / Catppuccin Mocha / Rosé Pine)"
              className="inline-flex h-6 items-center gap-1.5 rounded-[4px] border border-border/70 bg-card/65 px-2 font-mono text-[10px] tracking-wide text-card-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-foreground"
            >
              <Palette className="h-3 w-3 text-primary" aria-hidden="true" />
              <span>{OMARCHY_THEMES.find((t) => t.id === theme)?.label ?? "tokyo"}</span>
            </button>

            <button
              type="button"
              onClick={triggerPalette}
              aria-label="Open command and route jump palette"
              className="inline-flex h-6 items-center gap-1.5 rounded-[4px] border border-border/70 bg-card/65 px-2 font-mono text-[10px] text-card-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-foreground"
            >
              <Terminal className="h-3 w-3 text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">Ctrl+K</span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <kbd className="text-foreground">/</kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-6 w-7 items-center justify-center rounded-[4px] border border-border/70 bg-card/65 text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-primary lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <span
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-primary will-change-transform"
        />
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="hypr-pane-static mx-3 mt-1.5 px-3.5 py-3 lg:hidden"
          data-active="true"
        >
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status-live" />
              <span>moudjib@omarchy</span>
            </span>
            <span className="tabular-nums">{clock}</span>
          </div>
          <ul className="space-y-0.5">
            {navCommands.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-[4px] px-2.5 py-1.5 font-mono text-xs transition-colors ${
                      isActive
                        ? "bg-primary/18 text-primary"
                        : "text-card-foreground hover:bg-secondary/70 hover:text-foreground"
                    }`}
                  >
                    <span>
                      <span className="mr-2 text-primary" aria-hidden="true">
                        {idx + 1}
                      </span>
                      {item.label}
                    </span>
                    <span className="truncate pl-4 font-sans text-[11px] text-muted-foreground">
                      {item.description}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
