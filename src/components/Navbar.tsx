"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronDown, Menu, Terminal, X } from "lucide-react";
import { navCommands } from "@/data/profile";
import { gsap, HYPR_EASE, HYPR_MENU, HYPR_WORKSPACE, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  DEFAULT_THEME,
  getThemeMeta,
  OMARCHY_THEMES,
  readDomTheme,
  requestOmarchyTheme,
  type ThemeId,
} from "@/lib/themes";

const SHORT_LABELS: Record<string, string> = {
  about: "about",
  experience: "exp",
  projects: "systems",
  labs: "labs",
  skills: "stack",
  education: "edu",
  contact: "contact",
};

function formatClock(date: Date): string {
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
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
  const next = formatClock(new Date());
  if (next !== cachedClock) {
    cachedClock = next;
  }
  return cachedClock;
}

function subscribeClock(onStoreChange: () => void): () => void {
  const timer = window.setInterval(onStoreChange, 30_000);
  return () => window.clearInterval(timer);
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const theme = useSyncExternalStore(
    subscribeTheme,
    readDomTheme,
    () => DEFAULT_THEME as ThemeId,
  );
  const clock = useSyncExternalStore(subscribeClock, getClockSnapshot, () => "");
  const activeThemeMeta = getThemeMeta(theme);

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const themeWrapRef = useRef<HTMLDivElement>(null);
  const themePopoverRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Brief lock while programmatic smooth-scroll is in flight so the indicator glides directly to the clicked target
  const navLockUntilRef = useRef<number>(0);

  const jumpToSection = useCallback((sectionId: string) => {
    setMobileOpen(false);
    setThemeMenuOpen(false);
    navLockUntilRef.current = performance.now() + 750;
    setActiveId(sectionId);

    const target = document.getElementById(sectionId);
    if (target) {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 60);
      window.scrollTo({
        top,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      if (window.history?.replaceState) {
        window.history.replaceState(null, "", `#${sectionId}`);
      }
    }
  }, []);

  const jumpToTop = useCallback(() => {
    setMobileOpen(false);
    setThemeMenuOpen(false);
    navLockUntilRef.current = performance.now() + 750;
    setActiveId("");
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const sections = navCommands
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 18);

      if (performance.now() < navLockUntilRef.current) {
        return;
      }

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 140) {
        setActiveId("");
        return;
      }

      if (viewportBottom >= docHeight - 40) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const offset = 124;
      const aboutEl = document.getElementById("about");
      const expEl = document.getElementById("experience");
      const sideBySideAboutExp =
        aboutEl !== null &&
        expEl !== null &&
        Math.abs(aboutEl.getBoundingClientRect().top - expEl.getBoundingClientRect().top) < 40;

      let current = "";
      for (const section of sections) {
        const rectTop = section.getBoundingClientRect().top;
        if (sideBySideAboutExp && section.id === "experience") {
          // When About & Experience sit side-by-side on desktop, show About first, then Experience deeper into the timeline
          if (rectTop <= offset - 260) {
            current = "experience";
          }
          continue;
        }
        if (rectTop <= offset) {
          current = section.id;
        }
      }

      if (current) {
        setActiveId(current);
      }
    };

    const onNavJump = (event: Event) => {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (id) {
        navLockUntilRef.current = performance.now() + 750;
        setActiveId(id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("portfolio:nav-jump", onNavJump);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("portfolio:nav-jump", onNavJump);
    };
  }, []);

  // Dismiss popovers on Escape or outside click
  useEffect(() => {
    if (!mobileOpen && !themeMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setThemeMenuOpen(false);
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        themeMenuOpen &&
        themeWrapRef.current &&
        !themeWrapRef.current.contains(event.target as Node)
      ) {
        setThemeMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileOpen, themeMenuOpen]);

  // Top bar entrance + hairline scroll progress indicator
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".desktop-bar", {
          y: -10,
          opacity: 0,
          duration: 0.4,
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

  // Popin 60% animation for the desktop theme dropdown popover
  useGSAP(
    () => {
      if (!themeMenuOpen || !themePopoverRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          themePopoverRef.current,
          { scale: 0.64, opacity: 0, y: -4, transformOrigin: "top right" },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: HYPR_MENU + 0.06,
            ease: HYPR_EASE,
            clearProps: "transform,opacity",
          },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [themeMenuOpen], scope: themeWrapRef },
  );

  // Popin 60% animation for mobile drawer
  useGSAP(
    () => {
      if (!mobileOpen || !mobileNavRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          mobileNavRef.current,
          { scale: 0.76, opacity: 0, y: -6, transformOrigin: "top center" },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: HYPR_MENU + 0.06,
            ease: HYPR_EASE,
            clearProps: "transform,opacity",
          },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [mobileOpen], scope: headerRef },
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

  // Keep workspace pill pixel-aligned after fonts load and on resize
  useEffect(() => {
    const syncIndicator = () => {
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

    window.addEventListener("resize", syncIndicator);
    document.fonts?.ready.then(syncIndicator);
    return () => window.removeEventListener("resize", syncIndicator);
  }, [activeId]);

  const triggerPalette = () => {
    setMobileOpen(false);
    setThemeMenuOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  const selectTheme = (nextId: ThemeId) => {
    requestOmarchyTheme(nextId);
    setThemeMenuOpen(false);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40">
      <div
        className={`desktop-bar relative transition-[background-color,border-color] duration-300 ${
          scrolled
            ? "border-b border-border/80 bg-bg-deep/88 backdrop-blur-md"
            : "border-b border-border/35 bg-bg-deep/52 backdrop-blur-md"
        }`}
        style={{ transitionTimingFunction: "var(--ease-hypr)" }}
      >
        <div className="mx-auto flex h-10 max-w-[1160px] items-center justify-between gap-3 px-3 sm:px-4">
          {/* Left: Brand + Hyprland workspaces */}
          <div className="flex min-w-0 items-center gap-2.5">
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                jumpToTop();
              }}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 shrink-0 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M8 1.8 14 13.6 8 10.6 2 13.6 8 1.8Z" strokeLinejoin="round" />
              </svg>
              <span>moudjib</span>
            </a>

            <span className="hidden h-3.5 w-px shrink-0 bg-border/80 lg:inline-block" aria-hidden="true" />

            <nav
              ref={navRef}
              aria-label="Primary"
              className="relative hidden items-center gap-0.5 lg:flex"
            >
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 rounded-[4px] border border-primary/40 bg-primary/16 opacity-0 will-change-transform"
              />
              {navCommands.map((item, idx) => {
                const isActive = activeId === item.id;
                const shortLabel = SHORT_LABELS[item.id] ?? item.label;
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      jumpToSection(item.id);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] px-2 py-1 font-mono text-[11px] leading-none transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-card-foreground/80 hover:text-foreground"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={
                        isActive ? "font-semibold text-primary" : "text-muted-foreground"
                      }
                    >
                      {idx + 1}
                    </span>
                    <span>{shortLabel}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right: Live clock + Desktop Theme Selector + Ctrl+K launcher */}
          <div className="flex shrink-0 items-center gap-1.5">
            {clock ? (
              <div className="hidden items-center gap-1.5 whitespace-nowrap px-1.5 font-mono text-[11px] text-card-foreground/90 xl:flex">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status-live" />
                <span className="tabular-nums">{clock}</span>
              </div>
            ) : null}

            {/* Desktop Theme Selector */}
            <div ref={themeWrapRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setThemeMenuOpen((prev) => !prev);
                }}
                aria-expanded={themeMenuOpen}
                aria-haspopup="menu"
                aria-label={`Select desktop theme (current: ${activeThemeMeta.name})`}
                className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-border/80 bg-card/75 px-2 font-mono text-[11px] text-card-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-foreground/25"
                  style={{
                    background: `linear-gradient(135deg, ${activeThemeMeta.swatchAccent} 50%, ${activeThemeMeta.swatchSecondary} 50%)`,
                  }}
                />
                <span>{activeThemeMeta.label}</span>
                <ChevronDown
                  className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${
                    themeMenuOpen ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {themeMenuOpen ? (
                <div
                  ref={themePopoverRef}
                  role="menu"
                  aria-label="Desktop themes"
                  data-active="true"
                  className="hypr-pane-static absolute right-0 top-[calc(100%+6px)] z-50 w-56 overflow-hidden !bg-card/95 p-1.5 will-change-transform"
                >
                  <div className="mb-1 flex items-center justify-between px-2 py-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                    <span>desktop theme</span>
                    <span>4 presets</span>
                  </div>
                  <div className="space-y-0.5">
                    {OMARCHY_THEMES.map((item) => {
                      const isCurrent = item.id === theme;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isCurrent}
                          onClick={() => selectTheme(item.id)}
                          className={`flex w-full items-center justify-between gap-2.5 rounded-[4px] px-2 py-1.5 text-left transition-colors ${
                            isCurrent
                              ? "bg-primary/16 text-foreground"
                              : "text-card-foreground hover:bg-secondary/75 hover:text-foreground"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border border-border"
                              style={{ backgroundColor: item.swatchBg }}
                            >
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: item.swatchAccent }}
                              />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-mono text-[11px] font-medium leading-tight">
                                {item.name}
                              </p>
                              <p className="truncate font-sans text-[10px] text-muted-foreground">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          {isCurrent ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={triggerPalette}
              aria-label="Open command and route jump palette"
              className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-border/80 bg-card/75 px-2 font-mono text-[11px] text-card-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              <Terminal className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">Ctrl+K</span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <kbd className="text-foreground">/</kbd>
            </button>

            <button
              type="button"
              onClick={() => {
                setThemeMenuOpen(false);
                setMobileOpen((prev) => !prev);
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-border/80 bg-card/75 text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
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
          ref={mobileNavRef}
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="hypr-pane-static mx-3 mt-1.5 !bg-card/95 px-3.5 py-3 will-change-transform lg:hidden"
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
                    onClick={(event) => {
                      event.preventDefault();
                      jumpToSection(item.id);
                    }}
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
                      {SHORT_LABELS[item.id] ?? item.label}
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
