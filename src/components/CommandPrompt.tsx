"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { navCommands, profile } from "@/data/profile";
import { requestLockReplay } from "@/lib/boot";
import { gsap, HYPR_EASE, useGSAP } from "@/lib/gsap";
import { setLocale, type Locale } from "@/lib/i18n";
import { smoothScrollToId, smoothScrollToTop } from "@/lib/scroll";
import { requestOmarchyTheme, type ThemeId } from "@/lib/themes";

type PaletteAction =
  | { kind: "route"; id: string; command: string; description: string; targetId: string }
  | { kind: "filter"; id: string; command: string; description: string; track: string }
  | { kind: "theme"; id: string; command: string; description: string; themeId: ThemeId }
  | { kind: "lang"; id: string; command: string; description: string; locale: Locale }
  | {
      kind: "shell";
      id: string;
      command: string;
      description: string;
      shellCmd: "whoami" | "lock" | "replay" | "copy:email" | "clear";
    };

const PALETTE_ITEMS: PaletteAction[] = [
  ...navCommands.map((cmd) => ({
    kind: "route" as const,
    id: `route-${cmd.id}`,
    command: cmd.command,
    description: cmd.description,
    targetId: cmd.id,
  })),
  {
    kind: "filter",
    id: "filter-all",
    command: "filter:all",
    description: "Reset project filter to show all tracks",
    track: "All",
  },
  {
    kind: "filter",
    id: "filter-security",
    command: "filter:security",
    description: "Filter projects to Security track",
    track: "Security",
  },
  {
    kind: "filter",
    id: "filter-cloud",
    command: "filter:cloud",
    description: "Filter projects to Cloud & Network track",
    track: "Cloud & Network",
  },
  {
    kind: "filter",
    id: "filter-systems",
    command: "filter:systems",
    description: "Filter projects to Systems & Go track",
    track: "Systems & Go",
  },
  {
    kind: "theme",
    id: "theme-tokyo",
    command: "theme:tokyo-night",
    description: "Switch desktop theme to Tokyo Night (winding road)",
    themeId: "tokyo-night",
  },
  {
    kind: "theme",
    id: "theme-dark",
    command: "theme:matte-black",
    description: "Switch desktop theme to Matte Black (dark waters)",
    themeId: "matte-black",
  },
  {
    kind: "theme",
    id: "theme-black",
    command: "theme:vantablack",
    description: "Switch desktop theme to Vantablack (pure black)",
    themeId: "vantablack",
  },
  {
    kind: "theme",
    id: "theme-forest",
    command: "theme:everforest",
    description: "Switch desktop theme to Everforest (dark pine green)",
    themeId: "everforest",
  },
  {
    kind: "lang",
    id: "lang-en",
    command: "lang:en",
    description: "Switch interface language to English",
    locale: "en",
  },
  {
    kind: "lang",
    id: "lang-fr",
    command: "lang:fr",
    description: "Passer l'interface en français",
    locale: "fr",
  },
  {
    kind: "shell",
    id: "shell-lock",
    command: "lock",
    description: "Replay lock screen password unlock and full desktop boot",
    shellCmd: "lock",
  },
  {
    kind: "shell",
    id: "shell-replay",
    command: "replay",
    description: "Replay the Hyprland Super+Enter window split animation",
    shellCmd: "replay",
  },
  {
    kind: "shell",
    id: "shell-copy-email",
    command: "copy:email",
    description: "Copy email address to clipboard",
    shellCmd: "copy:email",
  },
  {
    kind: "shell",
    id: "shell-whoami",
    command: "whoami",
    description: "Print verified engineer identity and focus",
    shellCmd: "whoami",
  },
  {
    kind: "shell",
    id: "shell-clear",
    command: "clear",
    description: "Reset prompt input and shell output",
    shellCmd: "clear",
  },
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function CommandPrompt() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [shellOutput, setShellOutput] = useState<string | null>(null);

  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);

  const filteredItems = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return PALETTE_ITEMS;
    const stripped = clean.replace(/^\/+/, "");
    return PALETTE_ITEMS.filter(
      (item) =>
        item.command.toLowerCase().includes(clean) ||
        item.command.toLowerCase().includes(stripped) ||
        item.description.toLowerCase().includes(stripped) ||
        item.kind.includes(stripped),
    );
  }, [query]);

  const safeActiveIndex =
    filteredItems.length === 0 ? -1 : Math.min(activeIndex, filteredItems.length - 1);

  const scrollToId = useCallback((sectionId: string) => {
    smoothScrollToId(sectionId);
  }, []);

  const finishClose = useCallback((restoreFocus: boolean) => {
    closingRef.current = false;
    setOpen(false);
    setQuery("");
    setShellOutput(null);
    if (restoreFocus && lastFocusedRef.current) {
      const target = lastFocusedRef.current;
      lastFocusedRef.current = null;
      requestAnimationFrame(() => {
        target.focus({ preventScroll: true });
      });
    } else {
      lastFocusedRef.current = null;
    }
  }, []);

  const closePalette = useCallback(
    (restoreFocus = true) => {
      if (closingRef.current) return;
      if (prefersReducedMotion() || !dialogRef.current || !backdropRef.current) {
        finishClose(restoreFocus);
        return;
      }

      closingRef.current = true;
      gsap.to(backdropRef.current, {
        opacity: 0,
        duration: 0.12,
        ease: "none",
      });
      gsap.to(dialogRef.current, {
        scale: 0.72,
        opacity: 0,
        duration: 0.12,
        ease: "none",
        transformOrigin: "center center",
        onComplete: () => finishClose(restoreFocus),
      });
    },
    [finishClose],
  );

  const openPalette = useCallback((initialQuery = "") => {
    closingRef.current = false;
    if (document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setQuery(initialQuery);
    setActiveIndex(0);
    setOpen(true);
  }, []);

  // Omarchy menu popin 60% animation (matching looknfeel.lua omarchy-menu layer rule)
  useGSAP(
    () => {
      if (!open) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (backdropRef.current) {
          gsap.fromTo(
            backdropRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.2, ease: HYPR_EASE },
          );
        }
        if (dialogRef.current) {
          gsap.fromTo(
            dialogRef.current,
            { scale: 0.66, opacity: 0, transformOrigin: "center center" },
            {
              scale: 1,
              opacity: 1,
              duration: 0.26,
              ease: "back.out(1.2)",
              clearProps: "transform,opacity",
            },
          );
        }
      });
      return () => mm.revert();
    },
    { dependencies: [open], scope: backdropRef },
  );

  const executeItem = useCallback(
    (item: PaletteAction) => {
      if (item.kind === "route") {
        setShellOutput(null);
        closePalette(false);
        scrollToId(item.targetId);
        return;
      }

      if (item.kind === "filter") {
        closePalette(false);
        window.dispatchEvent(
          new CustomEvent("portfolio:filter-projects", {
            detail: { track: item.track },
          }),
        );
        scrollToId("projects");
        return;
      }

      if (item.kind === "theme") {
        requestOmarchyTheme(item.themeId);
        closePalette(true);
        return;
      }

      if (item.kind === "lang") {
        setLocale(item.locale);
        closePalette(true);
        return;
      }

      if (item.shellCmd === "lock") {
        closePalette(false);
        window.scrollTo(0, 0);
        window.setTimeout(() => {
          requestLockReplay();
        }, 120);
        return;
      }

      if (item.shellCmd === "replay") {
        closePalette(false);
        smoothScrollToTop();
        window.setTimeout(() => {
          window.dispatchEvent(new CustomEvent("portfolio:replay-hero"));
        }, window.scrollY > 40 ? 480 : 120);
        return;
      }

      if (item.shellCmd === "copy:email") {
        setQuery("");
        setActiveIndex(0);
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(profile.email).catch(() => {});
        }
        setShellOutput(`Copied ${profile.email} to clipboard`);
        inputRef.current?.focus({ preventScroll: true });
        return;
      }

      if (item.shellCmd === "whoami") {
        setQuery("");
        setActiveIndex(0);
        setShellOutput(
          `${profile.name} · ${profile.location} · Systems, Security, Cloud & Network Infrastructure · ESTIN Béjaïa '27`,
        );
        inputRef.current?.focus({ preventScroll: true });
        return;
      }

      setQuery("");
      setActiveIndex(0);
      setShellOutput(null);
      inputRef.current?.focus({ preventScroll: true });
    },
    [closePalette, scrollToId],
  );

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      const isCtrlK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const isSlash = event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey;

      if (open && event.key === "Escape") {
        event.preventDefault();
        closePalette(true);
        return;
      }

      if (open && event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length > 0) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const active = document.activeElement;

          if (event.shiftKey) {
            if (active === first || !dialogRef.current.contains(active)) {
              event.preventDefault();
              last.focus();
            }
          } else if (active === last || !dialogRef.current.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
        return;
      }

      if (isCtrlK) {
        if (open) {
          event.preventDefault();
          closePalette(true);
          return;
        }
        if (document.querySelector('[role="dialog"]')) {
          return;
        }
        event.preventDefault();
        openPalette("");
        return;
      }

      if (!isSlash || open) {
        return;
      }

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

      if (document.querySelector('[role="dialog"]')) {
        return;
      }

      event.preventDefault();
      openPalette("/");
    };

    const onOpenEvent = () => {
      if (open) {
        closePalette(true);
        return;
      }
      if (document.querySelector('[role="dialog"]')) {
        return;
      }
      openPalette("");
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    window.addEventListener("portfolio:open-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onGlobalKeyDown);
      window.removeEventListener("portfolio:open-palette", onOpenEvent);
    };
  }, [open, openPalette, closePalette]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = requestAnimationFrame(() => {
      const input = inputRef.current;
      if (input) {
        input.focus({ preventScroll: true });
        const len = input.value.length;
        input.setSelectionRange(len, len);
      }
    });

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    } else if (event.key === "Enter") {
      if (safeActiveIndex >= 0 && filteredItems[safeActiveIndex]) {
        event.preventDefault();
        executeItem(filteredItems[safeActiveIndex]);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      closePalette(true);
    }
  };

  const activeDescendantId =
    open && safeActiveIndex >= 0 && filteredItems[safeActiveIndex]
      ? `palette-option-${filteredItems[safeActiveIndex].id}`
      : undefined;

  useEffect(() => {
    if (!open || !activeDescendantId) return;
    document.getElementById(activeDescendantId)?.scrollIntoView({ block: "nearest" });
  }, [open, activeDescendantId]);

  if (!open) {
    return null;
  }

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-bg-deep/75 px-4 pt-[12vh] backdrop-blur-sm sm:pt-[15vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closePalette(true);
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command and route jump palette"
        data-active="true"
        className="hypr-pane-static w-full max-w-2xl overflow-hidden will-change-transform"
      >
        <div className="flex items-center gap-3 border-b border-border/80 px-4 py-3 font-mono">
          <span className="select-none text-xs font-semibold text-primary" aria-hidden="true">
            ❯
          </span>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Shell and route jump palette"
            aria-expanded={true}
            aria-controls="command-palette-list"
            aria-autocomplete="list"
            aria-activedescendant={activeDescendantId}
            value={query}
            placeholder='Jump to "/projects", "filter:security", "theme:tokyo", or "whoami"...'
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={() => closePalette(true)}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-border bg-secondary/70 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {shellOutput ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start justify-between gap-3 border-b border-border/80 bg-secondary/45 px-4 py-2.5 font-mono text-xs text-foreground"
          >
            <p className="leading-relaxed">
              <span className="mr-2 text-status-live" aria-hidden="true">
                [OK]
              </span>
              {shellOutput}
            </p>
            <button
              type="button"
              onClick={() => setShellOutput(null)}
              className="shrink-0 text-[11px] text-muted-foreground transition-colors hover:text-primary"
            >
              clear
            </button>
          </div>
        ) : null}

        <ul
          id="command-palette-list"
          role="listbox"
          aria-label="Available routes, filters, themes, and shell commands"
          className="max-h-80 overflow-y-auto p-1.5"
        >
          {filteredItems.length === 0 ? (
            <li className="px-3 py-3 font-mono text-xs text-muted-foreground">
              No matching command. Try <span className="text-foreground">/projects</span>,{" "}
              <span className="text-foreground">filter:security</span>,{" "}
              <span className="text-foreground">theme:tokyo</span>, or{" "}
              <span className="text-foreground">whoami</span>.
            </li>
          ) : (
            filteredItems.map((item, idx) => {
              const selected = idx === safeActiveIndex;
              return (
                <li
                  key={item.id}
                  id={`palette-option-${item.id}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    executeItem(item);
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-[4px] px-3 py-2 text-xs transition-colors ${
                    selected
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  <div className="flex shrink-0 items-center gap-2 font-mono">
                    <span
                      className={`rounded-[3px] px-1.5 py-0.5 text-[10px] uppercase ${
                        item.kind === "filter"
                          ? "bg-primary/15 text-primary"
                          : item.kind === "theme"
                            ? "bg-accent-rose/15 text-accent-rose"
                            : item.kind === "lang"
                              ? "bg-accent-cyan/15 text-accent-cyan"
                              : item.kind === "shell"
                                ? "bg-status-live/15 text-status-live"
                                : "bg-bg-deep text-muted-foreground"
                      }`}
                    >
                      {item.kind}
                    </span>
                    <span className="font-medium text-foreground">{item.command}</span>
                  </div>
                  <span className="truncate font-sans text-[11px] text-muted-foreground">
                    {item.description}
                  </span>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-border/80 bg-bg-deep/70 px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded-[3px] border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span>
              <kbd className="rounded-[3px] border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
                ↵
              </kbd>{" "}
              run
            </span>
            <span>
              <kbd className="rounded-[3px] border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
                1-7
              </kbd>{" "}
              workspaces ·{" "}
              <kbd className="rounded-[3px] border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
                t
              </kbd>{" "}
              theme
            </span>
          </div>
          <span>
            <kbd className="rounded-[3px] border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
              Esc
            </kbd>{" "}
            close
          </span>
        </div>
      </div>
    </div>
  );
}
