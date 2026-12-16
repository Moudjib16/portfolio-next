"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { navCommands, profile } from "@/data/profile";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function CommandPrompt() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [placeholder, setPlaceholder] = useState<string>(profile.commandPlaceholders[0]);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCommands = useMemo(() => {
    const clean = query.trim().replace(/^\/+/, "").toLowerCase();
    if (!clean) return navCommands;
    return navCommands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(clean) ||
        cmd.command.toLowerCase().includes(clean) ||
        cmd.description.toLowerCase().includes(clean),
    );
  }, [query]);

  const safeActiveIndex =
    filteredCommands.length === 0 ? -1 : Math.min(activeIndex, filteredCommands.length - 1);

  const navigateToSection = useCallback((sectionId: string) => {
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();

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

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const prompts = profile.commandPlaceholders;
    let promptIdx = 0;
    let charIdx = prompts[0].length;
    let deleting = false;
    let timerId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = prompts[promptIdx];

      if (!deleting) {
        if (charIdx < current.length) {
          charIdx += 1;
          setPlaceholder(current.slice(0, charIdx));
          timerId = setTimeout(tick, 55);
        } else {
          deleting = true;
          timerId = setTimeout(tick, 1700);
        }
      } else if (charIdx > 0) {
        charIdx -= 1;
        setPlaceholder(current.slice(0, charIdx));
        timerId = setTimeout(tick, 28);
      } else {
        deleting = false;
        promptIdx = (promptIdx + 1) % prompts.length;
        timerId = setTimeout(tick, 260);
      }
    };

    timerId = setTimeout(tick, 1800);
    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) {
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
      containerRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "center",
      });
      setQuery("/");
      setActiveIndex(0);
      setOpen(true);

      window.requestAnimationFrame(() => {
        inputRef.current?.focus({ preventScroll: true });
      });
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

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
      if (filteredCommands.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(Math.max(0, filteredCommands.length - 1));
        return;
      }
      if (filteredCommands.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      }
    } else if (event.key === "Enter") {
      if (open && safeActiveIndex >= 0 && filteredCommands[safeActiveIndex]) {
        event.preventDefault();
        navigateToSection(filteredCommands[safeActiveIndex].id);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      setQuery("");
      inputRef.current?.blur();
    }
  };

  const activeDescendantId =
    open && safeActiveIndex >= 0 && filteredCommands[safeActiveIndex]
      ? `command-option-${filteredCommands[safeActiveIndex].id}`
      : undefined;

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div
        className={`flex items-center gap-3 rounded-xl border bg-card/90 px-4 py-3 transition-colors backdrop-blur-sm ${
          open ? "border-primary ring-1 ring-primary/40" : "border-border hover:border-border/80"
        }`}
      >
        <span className="select-none font-semibold text-primary" aria-hidden="true">
          &gt;
        </span>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Jump to portfolio section with slash commands"
          aria-expanded={open}
          aria-controls="command-list"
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
          className="min-w-0 flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
        />
        <div className="hidden shrink-0 items-center gap-2 text-[11px] text-muted-foreground sm:flex">
          <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[11px] text-foreground">
            /
          </kbd>
          <span>for commands</span>
          <span className="text-border" aria-hidden="true">
            ·
          </span>
          <span>v1.0</span>
        </div>
      </div>

      {open ? (
        <ul
          id="command-list"
          role="listbox"
          aria-label="Available section commands"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-72 overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-2xl"
        >
          {filteredCommands.length === 0 ? (
            <li className="px-3 py-2.5 text-xs text-muted-foreground">
              No matching command. Try <span className="text-foreground">/projects</span> or{" "}
              <span className="text-foreground">/skills</span>.
            </li>
          ) : (
            filteredCommands.map((item, idx) => {
              const selected = idx === safeActiveIndex;
              return (
                <li
                  key={item.id}
                  id={`command-option-${item.id}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    navigateToSection(item.id);
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 text-xs transition-colors ${
                    selected
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  <span className="shrink-0 font-medium text-foreground">
                    <span className="text-primary" aria-hidden="true">
                      /
                    </span>
                    {item.label}
                  </span>
                  <span className="truncate text-[11px] text-muted-foreground">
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
