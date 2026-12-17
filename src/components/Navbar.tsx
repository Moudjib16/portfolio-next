"use client";

import { useEffect, useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import { navCommands, profile } from "@/data/profile";

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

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

      const offset = 120;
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

  const triggerPalette = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-4 px-5">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-primary/40 bg-card font-mono text-[11px] font-bold text-primary"
          >
            {profile.monogram}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">Abdelmoudjib</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {navCommands.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 font-mono text-xs transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-primary transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-2 rounded-full border border-border bg-card/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted-foreground lg:inline-flex">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-status-live"
            />
            <span>STATUS: AVAILABLE</span>
          </span>

          <button
            type="button"
            onClick={triggerPalette}
            aria-label="Open command and route jump palette"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/80 px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card/80 text-foreground transition-colors hover:border-primary/60 hover:text-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background/95 px-5 py-4 backdrop-blur-md lg:hidden"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status-live" />
            <span>STATUS: AVAILABLE</span>
          </div>
          <ul className="space-y-1">
            {navCommands.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-md px-3 py-2 font-mono text-xs transition-colors ${
                      isActive
                        ? "bg-card text-primary"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <span>
                      <span className="text-primary" aria-hidden="true">
                        /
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
