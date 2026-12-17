"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

const PLACEHOLDERS = [
  'Jump to "/projects" or "filter:security"',
  'Try "/experience", "filter:cloud", or "whoami"',
  'Try "/skills", "filter:systems", or "/contact"',
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function CommandPrompt() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [placeholder, setPlaceholder] = useState<string>(PLACEHOLDERS[0]);
  const [shellOutput, setShellOutput] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

  const executeItem = useCallback(
    (item: PaletteAction) => {
      setOpen(false);
      setQuery("");
      inputRef.current?.blur();

      if (item.kind === "route") {
        setShellOutput(null);
        scrollToId(item.targetId);
        return;
      }

      if (item.kind === "filter") {
        setShellOutput(`Applied project track filter: ${item.track}`);
        window.dispatchEvent(
          new CustomEvent("portfolio:filter-projects", {
            detail: { track: item.track },
          }),
        );
        scrollToId("projects");
        return;
      }

      if (item.shellCmd === "whoami") {
        setShellOutput(
          `${profile.name} · ${profile.location} · Systems, Security, Cloud & Network Infrastructure · ESTIN '27 · EN C1 (EF SET)`,
        );
        return;
      }

      setShellOutput(null);
    },
    [scrollToId],
  );

  const focusPalette = useCallback((initialQuery = "") => {
    containerRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
    setQuery(initialQuery);
    setActiveIndex(0);
    setOpen(true);
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    let promptIdx = 0;
    let charIdx = PLACEHOLDERS[0].length;
    let deleting = false;
    let timerId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = PLACEHOLDERS[promptIdx];

      if (!deleting) {
        if (charIdx < current.length) {
          charIdx += 1;
          setPlaceholder(current.slice(0, charIdx));
          timerId = setTimeout(tick, 45);
        } else {
          deleting = true;
          timerId = setTimeout(tick, 2200);
        }
      } else if (charIdx > 0) {
        charIdx -= 1;
        setPlaceholder(current.slice(0, charIdx));
        timerId = setTimeout(tick, 22);
      } else {
        deleting = false;
        promptIdx = (promptIdx + 1) % PLACEHOLDERS.length;
        timerId = setTimeout(tick, 240);
      }
    };

    timerId = setTimeout(tick, 2200);
    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      const isCtrlK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const isSlash = event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey;

      if (!isCtrlK && !isSlash) {
        return;
      }

      if (isSlash) {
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
      }

      if (document.querySelector('[role="dialog"]')) {
        return;
      }

      event.preventDefault();
      focusPalette(isSlash ? "/" : "");
    };

    const onOpenEvent = () => {
      focusPalette("");
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    window.addEventListener("portfolio:open-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onGlobalKeyDown);
      window.removeEventListener("portfolio:open-palette", onOpenEvent);
    };
  }, [focusPalette]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
        return;
      }
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(Math.max(0, filteredItems.length - 1));
        return;
      }
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    } else if (event.key === "Enter") {
      if (open && safeActiveIndex >= 0 && filteredItems[safeActiveIndex]) {
        event.preventDefault();
        executeItem(filteredItems[safeActiveIndex]);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      setQuery("");
      inputRef.current?.blur();
    }
  };

  const activeDescendantId =
    open && safeActiveIndex >= 0 && filteredItems[safeActiveIndex]
      ? `palette-option-${filteredItems[safeActiveIndex].id}`
      : undefined;

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl">
      <div
        className={`flex items-center gap-3 rounded-xl border bg-card/90 px-4 py-3 font-mono transition-colors backdrop-blur-sm ${
          open ? "border-primary ring-1 ring-primary/40" : "border-border hover:border-primary/40"
        }`}
      >
        <span className="select-none text-xs font-semibold text-primary" aria-hidden="true">
          $&gt;
        </span>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Shell and route jump palette"
          aria-expanded={open}
          aria-controls="command-palette-list"
          aria-autocomplete="list"
          aria-activedescendant={activeDescendantId}
          value={query}
          placeholder={placeholder}
          onFocus={() => {
            setOpen(true);
            setActiveIndex(0);
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onKeyDown={handleInputKeyDown}
          className="min-w-0 flex-1 bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
        />
        <div className="hidden shrink-0 items-center gap-1.5 text-[11px] text-muted-foreground sm:flex">
          <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] text-foreground">
            Ctrl+K
          </kbd>
          <span>or</span>
          <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] text-foreground">
            /
          </kbd>
        </div>
      </div>

      {shellOutput ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-2 flex items-start justify-between gap-3 rounded-lg border border-primary/30 bg-card/90 px-3.5 py-2 font-mono text-xs text-foreground"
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

      {open ? (
        <ul
          id="command-palette-list"
          role="listbox"
          aria-label="Available routes, filters, and shell commands"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-72 overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-2xl"
        >
          {filteredItems.length === 0 ? (
            <li className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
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
      ) : null}
    </div>
  );
}
