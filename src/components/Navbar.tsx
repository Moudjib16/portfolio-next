"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronDown, Menu, Terminal, X } from "lucide-react";
import { navCommands } from "@/data/profile";
import { gsap, HYPR_EASE, HYPR_MENU, HYPR_WORKSPACE, useGSAP } from "@/lib/gsap";
import { isDesktopUnlocked } from "@/lib/boot";
import { toggleLocale, UI_COPY, useLocale } from "@/lib/i18n";
import {
  getLayoutOffsetTop,
  isHorizontalDesktopActive,
  smoothScrollToId,
  smoothScrollToTop,
  stepWorkspace,
} from "@/lib/scroll";
import {
  DEFAULT_THEME,
  getThemeMeta,
  OMARCHY_THEMES,
  readDomTheme,
  requestOmarchyTheme,
  type ThemeId,
} from "@/lib/themes";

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

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const locale = useLocale();
  const copy = UI_COPY[locale];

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

  const navLockedRef = useRef(false);
  const activeIdRef = useRef("");

  const jumpToSection = useCallback((sectionId: string) => {
    setMobileOpen(false);
    setThemeMenuOpen(false);
    smoothScrollToId(sectionId);
  }, []);

  const jumpToTop = useCallback(() => {
    setMobileOpen(false);
    setThemeMenuOpen(false);
    smoothScrollToTop();
  }, []);

  // Hyprland-style keyboard workspace shortcuts: 1-7 jump sections, 0 jump top, t cycle theme
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "0") {
        event.preventDefault();
        jumpToTop();
        return;
      }

      if (event.key >= "1" && event.key <= "7") {
        const idx = Number(event.key) - 1;
        const cmd = navCommands[idx];
        if (cmd) {
          event.preventDefault();
          jumpToSection(cmd.id);
        }
        return;
      }

      if (event.key === "ArrowLeft" && isHorizontalDesktopActive()) {
        event.preventDefault();
        stepWorkspace(-1);
        return;
      }

      if (event.key === "ArrowRight" && isHorizontalDesktopActive()) {
        event.preventDefault();
        stepWorkspace(1);
        return;
      }

      if (event.key === "PageUp" && isHorizontalDesktopActive()) {
        event.preventDefault();
        stepWorkspace(-1);
        return;
      }

      if (event.key === "PageDown" && isHorizontalDesktopActive()) {
        event.preventDefault();
        stepWorkspace(1);
        return;
      }

      if (event.key.toLowerCase() === "t") {
        event.preventDefault();
        const current = readDomTheme();
        const idx = OMARCHY_THEMES.findIndex((item) => item.id === current);
        const next = OMARCHY_THEMES[(idx + 1) % OMARCHY_THEMES.length].id;
        requestOmarchyTheme(next);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [jumpToSection, jumpToTop]);

  useEffect(() => {
    const sections = navCommands
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 18);

      // In desktop horizontal mode, portfolio:workspace-change drives activeId & progress bar
      if (isHorizontalDesktopActive()) {
        return;
      }

      if (progressRef.current) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, scrollY / maxScroll));
        progressRef.current.style.transform = `scaleX(${pct})`;
      }

      if (navLockedRef.current) {
        return;
      }

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 140) {
        if (activeIdRef.current !== "") {
          activeIdRef.current = "";
          setActiveId("");
        }
        return;
      }

      if (viewportBottom >= docHeight - 32) {
        const lastId = sections[sections.length - 1].id;
        if (activeIdRef.current !== lastId) {
          activeIdRef.current = lastId;
          setActiveId(lastId);
        }
        return;
      }

      const probeY = scrollY + 128;
      const aboutEl = document.getElementById("about");
      const expEl = document.getElementById("experience");
      const aboutTop = aboutEl ? getLayoutOffsetTop(aboutEl) : 0;
      const expTop = expEl ? getLayoutOffsetTop(expEl) : 0;
      const sideBySideAboutExp =
        aboutEl !== null && expEl !== null && Math.abs(aboutTop - expTop) < 40;

      let current = "";
      for (const section of sections) {
        const sectionTop = getLayoutOffsetTop(section);
        if (sideBySideAboutExp && section.id === "experience") {
          if (probeY >= sectionTop + 260) {
            current = "experience";
          }
          continue;
        }
        if (probeY >= sectionTop) {
          current = section.id;
        }
      }

      if (current && current !== activeIdRef.current) {
        activeIdRef.current = current;
        setActiveId(current);
      }
    };

    const onWorkspaceChange = (event: Event) => {
      const detail = (event as CustomEvent<{ index: number; id: string; progress: number }>).detail;
      if (!detail) return;

      setScrolled(detail.index > 0);

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: Math.min(1, Math.max(0, detail.progress)),
          duration: 0.44,
          ease: HYPR_EASE,
          overwrite: true,
        });
      }

      if (navLockedRef.current) return;

      const nextActive = detail.id === "top" ? "" : detail.id;
      if (nextActive !== activeIdRef.current) {
        activeIdRef.current = nextActive;
        setActiveId(nextActive);
      }
    };

    const onNavJump = (event: Event) => {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id ?? "";
      navLockedRef.current = true;
      activeIdRef.current = id;
      setActiveId(id);
    };

    const onNavJumpEnd = () => {
      navLockedRef.current = false;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("portfolio:workspace-change", onWorkspaceChange);
    window.addEventListener("portfolio:nav-jump", onNavJump);
    window.addEventListener("portfolio:nav-jump-end", onNavJumpEnd);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("portfolio:workspace-change", onWorkspaceChange);
      window.removeEventListener("portfolio:nav-jump", onNavJump);
      window.removeEventListener("portfolio:nav-jump-end", onNavJumpEnd);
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

  // Top bar slides down from top right as the lock screen unlocks
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bar = headerRef.current?.querySelector<HTMLElement>(".desktop-bar");
        if (!bar) return;

        const slideIn = () => {
          gsap.fromTo(
            bar,
            { y: -48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              ease: HYPR_EASE,
              clearProps: "transform,opacity",
            },
          );
        };

        const hideForLock = () => {
          gsap.set(bar, { y: -48, opacity: 0 });
        };

        if (isDesktopUnlocked()) {
          slideIn();
        } else {
          hideForLock();
        }

        window.addEventListener("portfolio:desktop-unlocked", slideIn);
        window.addEventListener("portfolio:lock-screen", hideForLock);
        return () => {
          window.removeEventListener("portfolio:desktop-unlocked", slideIn);
          window.removeEventListener("portfolio:lock-screen", hideForLock);
        };
      });

      return () => mm.revert();
    },
    { scope: headerRef },
  );

  // Elastic popin animation for the desktop theme dropdown popover
  useGSAP(
    () => {
      if (!themeMenuOpen || !themePopoverRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          themePopoverRef.current,
          { scale: 0.68, opacity: 0, y: -4, transformOrigin: "top right" },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: "back.out(1.22)",
            clearProps: "transform,opacity",
          },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [themeMenuOpen], scope: themeWrapRef },
  );

  // Popin animation for mobile drawer
  useGSAP(
    () => {
      if (!mobileOpen || !mobileNavRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          mobileNavRef.current,
          { scale: 0.78, opacity: 0, y: -6, transformOrigin: "top center" },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: HYPR_MENU,
            ease: "back.out(1.16)",
            clearProps: "transform,opacity",
          },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [mobileOpen], scope: headerRef },
  );

  // Hyprland workspace indicator slide (re-aligns on activeId or locale change)
  useGSAP(
    () => {
      const indicator = indicatorRef.current;
      if (!indicator) return;

      const activeLink = activeId ? linkRefs.current[activeId] : null;
      if (!activeLink) {
        gsap.to(indicator, {
          opacity: 0,
          duration: 0.16,
          ease: HYPR_EASE,
          overwrite: true,
        });
        return;
      }

      gsap.to(indicator, {
        x: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
        duration: HYPR_WORKSPACE * 0.85,
        ease: HYPR_EASE,
        overwrite: true,
      });
    },
    { dependencies: [activeId, locale], scope: navRef },
  );

  // Re-align workspace pill on window resize and once after initial font load
  useEffect(() => {
    const alignPill = () => {
      const indicator = indicatorRef.current;
      const current = activeIdRef.current;
      const activeLink = current ? linkRefs.current[current] : null;
      if (indicator && activeLink) {
        gsap.set(indicator, {
          x: activeLink.offsetLeft,
          width: activeLink.offsetWidth,
        });
      }
    };

    window.addEventListener("resize", alignPill);
    document.fonts?.ready.then(alignPill);
    return () => window.removeEventListener("resize", alignPill);
  }, []);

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
                const shortLabel = copy.navLabels[item.id] ?? item.label;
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

          {/* Right: Live clock + EN/FR + Desktop Theme Selector + Ctrl+K launcher */}
          <div className="flex shrink-0 items-center gap-1.5">
            {clock ? (
              <div className="hidden items-center gap-1.5 whitespace-nowrap px-1.5 font-mono text-[11px] text-card-foreground/90 xl:flex">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status-live" />
                <span className="tabular-nums">{clock}</span>
              </div>
            ) : null}

            {/* EN / FR toggle */}
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "en" ? "Passer en français" : "Switch to English"}
              title={locale === "en" ? "Switch to French (FR)" : "Switch to English (EN)"}
              className="inline-flex h-7 items-center rounded-[4px] border border-border/80 bg-card/75 px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-card-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {locale}
            </button>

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
                    <span>{copy.themeMenuTitle}</span>
                    <span>{copy.themePresets}</span>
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
              <span>moudjib@arch</span>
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
                      {copy.navLabels[item.id] ?? item.label}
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
