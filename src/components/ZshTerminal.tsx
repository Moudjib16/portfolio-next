"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export default function ZshTerminal() {
  const entries = profile.terminalLines;
  const containerRef = useRef<HTMLDivElement>(null);

  const [started, setStarted] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      const id = window.setTimeout(() => {
        setLineIndex(entries.length);
        setCharCount(0);
        setShowOutput(true);
        setDone(true);
        setStarted(true);
      }, 0);
      return () => window.clearTimeout(id);
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (observed) => {
        if (observed.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [entries.length]);

  useEffect(() => {
    if (!started || done) return;

    const currentEntry = entries[lineIndex];
    if (!currentEntry) {
      const id = window.setTimeout(() => setDone(true), 0);
      return () => window.clearTimeout(id);
    }

    if (!showOutput) {
      if (charCount < currentEntry.command.length) {
        const id = window.setTimeout(() => {
          setCharCount((c) => c + 1);
        }, 36);
        return () => window.clearTimeout(id);
      }

      const id = window.setTimeout(() => {
        setShowOutput(true);
      }, 170);
      return () => window.clearTimeout(id);
    }

    const id = window.setTimeout(() => {
      if (lineIndex + 1 < entries.length) {
        setLineIndex((i) => i + 1);
        setCharCount(0);
        setShowOutput(false);
      } else {
        setLineIndex(entries.length);
        setDone(true);
      }
    }, 320);

    return () => window.clearTimeout(id);
  }, [started, done, entries, lineIndex, charCount, showOutput]);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-xl border border-border bg-card shadow-lg"
    >
      <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-muted-foreground/50" />
          <span className="h-2.5 w-2.5 rounded-full border border-muted-foreground/50" />
          <span className="h-2.5 w-2.5 rounded-full border border-muted-foreground/50" />
        </div>
        <span className="text-[11px] text-muted-foreground">~/moudjib — zsh</span>
        <span className="w-10" aria-hidden="true" />
      </div>

      <div className="space-y-3 p-4 text-xs leading-relaxed">
        {entries.map((entry, idx) => {
          const isPast = idx < lineIndex;
          const isCurrent = idx === lineIndex && !done;

          if (!isPast && !isCurrent) {
            return null;
          }

          const typedCommand = isPast
            ? entry.command
            : entry.command.slice(0, charCount);
          const outputVisible = isPast || (isCurrent && showOutput);

          return (
            <div key={entry.command} className="space-y-1">
              <div className="flex items-center gap-2 text-foreground">
                <span className="select-none text-primary" aria-hidden="true">
                  $
                </span>
                <span>{typedCommand}</span>
                {isCurrent && !showOutput ? (
                  <span
                    aria-hidden="true"
                    className="terminal-cursor inline-block h-3.5 w-2 bg-primary align-middle"
                  />
                ) : null}
              </div>
              {outputVisible ? (
                <p className="pl-4 text-muted-foreground">{entry.output}</p>
              ) : null}
            </div>
          );
        })}

        {done ? (
          <div className="flex items-center gap-2 text-foreground">
            <span className="select-none text-primary" aria-hidden="true">
              $
            </span>
            <span
              aria-hidden="true"
              className="terminal-cursor inline-block h-3.5 w-2 bg-primary align-middle"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
