"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Palette, Terminal, X } from "lucide-react";
import { navCommands, profile } from "@/data/profile";
import { gsap, HYPR_EASE, HYPR_FAST, ScrollTrigger, useGSAP } from "@/lib/gsap";

const OMARCHY_THEMES = [
  { id: "rose-pine", label: "rosé" },
  { id: "mocha", label: "mocha" },
  { id: "tokyo", label: "tokyo" },
] as const;

type ThemeId = (typeof OMARCHY_THEMES)[number]["id"];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>("rose-pine");

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "rose-pine" || current === "mocha" || current === "tokyo") {
      setTheme(current);
    }
  }, []);

  const cycleTheme = () => {
    const idx = OMARCHY_THEMES.findIndex((t) => t.id === theme);
    const next = OMARCHY_THEMES[(idx + 1) % OMARCHY_THEMES.length].id;
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("omarchy-theme", next);
    } catch {
      // ignore storage errors in private browsing
    }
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

      const offset = 128;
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
      { rootMargin: "-96px 0px -55% 0px", threshold: [0, 0.2, 0.6] },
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

  // Waybar entrance + hairline scroll progress indicator
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".waybar-shell", {
          y: -12,
          opacity: 0,
          duration: 0.5,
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
                scrub: 0.25,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: headerRef },
  );

  // Hyprland Waybar active workspace pill glide
  useGSAP(
    () => {
      const indicator = indicatorRef.current;
      if (!indicator) return;

      const activeLink = activeId ? linkRefs.current[activeId] : null;
      if (!activeLink) {
        gsap.to(indicator, {
          opacity: 0,
          duration: 0.2,
          ease: HYPR_EASE,
          overwrite: true,
        });
        return;
      }

      gsap.to(indicator, {
        x: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
        duration: HYPR_FAST,
        ease: HYPR_EASE,
        overwrite: true,
      });
    },
    { dependencies: [activeId], scope: navRef },
  );

  // Keep workspace pill aligned on viewport resize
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
    <header ref={headerRef} className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="waybar-shell relative mx-auto flex h-12 max-w-[1100px] items-center justify-between gap-3 overflow-hidden rounded-lg border border-border/90 bg-card/85 px-3.5 backdrop-blur-md">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded border border-primary/50 bg-secondary font-mono text-[10px] font-bold text-primary"
          >
            {profile.monogram}
          </span>
          <span className="hidden sm:inline">moudjib@omarchy</span>
          <span className="sm:hidden">moudjib</span>
        </a>

        <nav ref={navRef} aria-label="Primary" className="relative hidden items-center gap-1 lg:flex">
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 rounded-md border border-primary/50 bg-primary/15 opacity-0 will-change-transform"
          />
          {navCommands.map((item, idx) => {
            const isActive = activeId === item.id;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative z-10 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={isActive ? "text-primary" : "text-muted-foreground/60"}
                >
                  {num}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Switch Omarchy theme (current: ${theme})`}
            title="Switch Omarchy theme (Rosé Pine / Catppuccin Mocha / Tokyo Night)"
            className="inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-background/60 px-2 py-1 font-mono text-[10px] tracking-wider text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
          >
            <Palette className="h-3 w-3 text-primary" aria-hidden="true" />
            <span>{OMARCHY_THEMES.find((t) => t.id === theme)?.label ?? "rosé"}</span>
          </button>

          <button
            type="button"
            onClick={triggerPalette}
            aria-label="Open command and route jump palette"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/80 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
          >
            <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-secondary/80 text-foreground transition-colors hover:border-primary/60 hover:text-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <span
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-primary/70 will-change-transform"
        />
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-[1100px] rounded-lg border border-border bg-card/95 px-4 py-3.5 backdrop-blur-md lg:hidden"
        >
          <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status-live" />
            <span>STATUS: AVAILABLE</span>
          </div>
          <ul className="space-y-1">
            {navCommands.map((item, idx) => {
              const isActive = activeId === item.id;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-md px-3 py-2 font-mono text-xs transition-colors ${
                      isActive
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                    }`}
                  >
                    <span>
                      <span className="mr-2 text-primary/80" aria-hidden="true">
                        {num}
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
