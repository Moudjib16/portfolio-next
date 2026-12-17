"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { navCommands, profile } from "@/data/profile";

type PaletteAction =
  | { kind: "route"; id: string; command: string; description: string; targetId: string }
  | { kind: "filter"; id: string; command: string; description: string; track: string }
  | { kind: "shell"; id: string; command: string; description: string; shellCmd: "whoami" | "clear" };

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

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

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
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      if (window.history?.replaceState) {
        window.history.replaceState(null, "", `#${sectionId}`);
      }
    }
  }, []);

  const closePalette = useCallback((restoreFocus = true) => {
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

  const openPalette = useCallback((initialQuery = "") => {
    if (document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setQuery(initialQuery);
    setActiveIndex(0);
    setOpen(true);
  }, []);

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

      if (item.shellCmd === "whoami") {
        setQuery("");
        setActiveIndex(0);
        setShellOutput(
          `${profile.name} · ${profile.location} · Systems, Security, Cloud & Network Infrastructure · ESTIN '27 · EN C1 (EF SET)`,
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/75 px-4 pt-[12vh] backdrop-blur-sm sm:pt-[15vh]"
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
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5 font-mono">
          <span className="select-none text-xs font-semibold text-primary" aria-hidden="true">
            $&gt;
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
            placeholder='Jump to "/projects", "filter:security", or "whoami"...'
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
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/70 text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {shellOutput ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start justify-between gap-3 border-b border-border bg-secondary/40 px-4 py-2.5 font-mono text-xs text-foreground"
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
          aria-label="Available routes, filters, and shell commands"
          className="max-h-80 overflow-y-auto p-1.5"
        >
          {filteredItems.length === 0 ? (
            <li className="px-3 py-3 font-mono text-xs text-muted-foreground">
              No matching command. Try <span className="text-foreground">/projects</span>,{" "}
              <span className="text-foreground">filter:security</span>, or{" "}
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
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 text-xs transition-colors ${
                    selected
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  <div className="flex shrink-0 items-center gap-2 font-mono">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] uppercase ${
                        item.kind === "filter"
                          ? "bg-primary/15 text-primary"
                          : item.kind === "shell"
                            ? "bg-status-live/15 text-status-live"
                            : "bg-background text-muted-foreground"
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

        <div className="flex items-center justify-between border-t border-border bg-secondary/30 px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
                ↵
              </kbd>{" "}
              run
            </span>
          </div>
          <span>
            <kbd className="rounded border border-border bg-secondary px-1 py-0.5 text-[10px] text-foreground">
              Esc
            </kbd>{" "}
            close
          </span>
        </div>
      </div>
    </div>
  );
}
