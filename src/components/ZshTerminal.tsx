"use client";

import { useRef, useState } from "react";
import { education } from "@/data/education";
import { profile } from "@/data/profile";

interface ShellEntry {
  id: number;
  command: string;
  lines: string[];
  status?: "ok" | "err";
  tabular?: boolean;
}

const QUICK_COMMANDS = ["whoami", "uname -a", "ss -tulpn", "cat certs.txt"] as const;

function resolveCommand(
  raw: string,
): { lines: string[]; status: "ok" | "err"; tabular?: boolean } | "CLEAR" {
  const cmd = raw.trim().replace(/\s+/g, " ").toLowerCase();

  if (cmd === "clear") {
    return "CLEAR";
  }

  if (cmd === "whoami") {
    return {
      status: "ok",
      lines: [
        `${profile.name} · ${profile.location}`,
        "Systems, Security, Cloud & Network Infrastructure Engineer",
        `Focus: ${profile.terminalLines[1].output}`,
      ],
    };
  }

  if (cmd === "uname -a") {
    return {
      status: "ok",
      lines: [
        "Linux arch-t14s x86_64 GNU/Linux · Arch Linux daily driver",
        `Homelab: ${profile.terminalLines[2].output}`,
        `Degree: ${education.shortName} (${education.period}) · Languages: English (C1 — EF SET)`,
      ],
    };
  }

  if (cmd === "ss -tulpn") {
    return {
      status: "ok",
      tabular: true,
      lines: [
        "PROTO STATE  LOCAL:PORT      SERVICE",
        "tcp   LISTEN 0.0.0.0:443     nginx (Odoo Single Window · Let's Encrypt TLS)",
        "tcp   LISTEN lan:3128        squid (transparent TLS proxy · internal CA)",
        "tcp   LISTEN lan-only:5432   postgres (hospital intranet portal · LAN-only)",
        "udp   UNCONN 0.0.0.0:2055    ntopng / suricata (WAN IPS + LAN IDS)",
      ],
    };
  }

  if (cmd === "cat certs.txt") {
    const certLines = education.certifications.map(
      (cert) => `[PASS] ${cert.issuer} — ${cert.title} (${cert.detail})`,
    );
    const langLine = `Languages: ${education.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}`;
    return {
      status: "ok",
      lines: [...certLines, langLine],
    };
  }

  if (cmd === "cat focus.txt") {
    return { status: "ok", lines: [profile.terminalLines[1].output] };
  }

  if (cmd === "cat homelab.txt") {
    return { status: "ok", lines: [profile.terminalLines[2].output] };
  }

  if (cmd === "help") {
    return {
      status: "ok",
      lines: [
        "Available commands: whoami, uname -a, ss -tulpn, cat certs.txt, cat focus.txt, cat homelab.txt, clear",
      ],
    };
  }

  return {
    status: "err",
    lines: [`zsh: command not found: ${raw.trim()} (try "help" or click a command pill above)`],
  };
}

export default function ZshTerminal() {
  const [entries, setEntries] = useState<ShellEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: [
        `${profile.name} · ${profile.location}`,
        "Systems, Security, Cloud & Network Infrastructure Engineer",
        `Focus: ${profile.terminalLines[1].output}`,
      ],
      status: "ok",
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  const nextIdRef = useRef(2);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = resolveCommand(trimmed);
    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);
    setInput("");

    if (result === "CLEAR") {
      setEntries([]);
      return;
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [
      ...prev.slice(-4),
      {
        id,
        command: trimmed,
        lines: result.lines,
        status: result.status,
        tabular: result.tabular,
      },
    ]);

    window.requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runCommand(input);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg">
      <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="h-2 w-2 rounded-full bg-status-live" aria-hidden="true" />
          <span className="font-semibold text-foreground">moudjib@arch-t14s:~</span>
        </div>
        <span className="font-mono text-[10px] tracking-wider text-status-live uppercase">
          zsh · UP
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-border/80 bg-background/50 px-3.5 py-2">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            {cmd}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            runCommand("clear");
            inputRef.current?.focus();
          }}
          className="ml-auto rounded-md border border-border/70 px-2 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
        >
          clear
        </button>
      </div>

      <div
        ref={outputRef}
        onClick={() => inputRef.current?.focus()}
        className="max-h-64 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
      >
        {entries.length === 0 ? (
          <p className="text-[11px] text-muted-foreground">
            Terminal cleared. Click a command pill above or type <span className="text-primary">help</span>.
          </p>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              <div className="flex items-center gap-2 text-foreground">
                <span className="select-none text-primary" aria-hidden="true">
                  $
                </span>
                <span className="font-medium">{entry.command}</span>
              </div>
              {entry.tabular ? (
                <div className="overflow-x-auto pl-4">
                  <pre className="whitespace-pre font-mono text-xs leading-relaxed text-muted-foreground">
                    {entry.lines.join("\n")}
                  </pre>
                </div>
              ) : (
                <div className="space-y-0.5 pl-4">
                  {entry.lines.map((line) => (
                    <p
                      key={line}
                      className={
                        entry.status === "err"
                          ? "text-amber-400"
                          : line.startsWith("[PASS]")
                            ? "text-status-live"
                            : "break-words text-muted-foreground"
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))
        )}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 pt-1 text-foreground"
        >
          <label htmlFor="arch-shell-input" className="sr-only">
            Interactive shell command input
          </label>
          <span className="select-none text-primary" aria-hidden="true">
            $
          </span>
          <input
            id="arch-shell-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type whoami, ss -tulpn, help..."
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
