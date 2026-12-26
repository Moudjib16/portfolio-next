"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { gsap, HYPR_EASE, useGSAP } from "@/lib/gsap";

type HeroPaneId = "home" | "terminal" | "gcp-posture-scanner" | "netflow-ids-xai";

const HERO_TILES = [
  {
    id: "gcp-posture-scanner" as const,
    workspace: "03",
    title: "GCP Security Posture Scanner",
    summary:
      "Read-only Go CLI auditing GCP projects across 10 IAM, Storage, VPC firewall & Audit Log rules with offline httptest CI.",
    tags: ["Go", "GCP", "Terraform"],
    href: "#project-gcp-posture-scanner",
  },
  {
    id: "netflow-ids-xai" as const,
    workspace: "04",
    title: "NetFlow IDS with SHAP Triage",
    summary:
      "Leakage-free intrusion detection pipeline with temporal + host-grouped splits, SOC cost analysis, and per-alert TreeSHAP.",
    tags: ["Python", "XGBoost", "SHAP"],
    href: "#project-netflow-ids-xai",
  },
] as const;

const TERMINAL_LINES = [
  { key: "core", value: "pfSense / Suricata · UTM · TLS/PKI", color: "text-primary" },
  { key: "stack", value: "Go · GCP · Terraform · Linux", color: "text-accent-rose" },
  { key: "research", value: "XGBoost · SHAP · 0% host leak", color: "text-accent-cyan" },
  { key: "side", value: "Next.js intranet · Kotlin (Sahl) · RL", color: "text-status-live" },
] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [focusedPane, setFocusedPane] = useState<HeroPaneId>("home");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: HYPR_EASE } });

        // Hyprland popin 60% feel (like Super+Esc omarchy-menu): smooth scale-out from center
        tl.from(".hypr-window", {
          scale: 0.78,
          opacity: 0,
          duration: 0.54,
          stagger: 0.06,
          transformOrigin: "center center",
          clearProps: "transform,opacity",
        }).from(
          ".hero-term-line",
          {
            x: 8,
            opacity: 0,
            duration: 0.34,
            stagger: 0.045,
            clearProps: "transform,opacity",
          },
          "-=0.32",
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[calc(100svh-2.25rem)] items-center py-2.5 sm:py-4"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-2.5 sm:px-3">
        {/* Top Row: Hyprland 2-Pane Tiled Split (tight gaps matching gaps_in=3) */}
        <div className="grid gap-2 lg:grid-cols-2 lg:items-stretch">
          {/* Active Window: [01/home] — frameless Hyprland tile + Neovim statusline */}
          <div
            data-active={focusedPane === "home"}
            onMouseEnter={() => setFocusedPane("home")}
            onFocus={() => setFocusedPane("home")}
            className="hypr-window hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform"
          >
            <div className="flex flex-1 flex-col justify-center px-6 py-7 sm:px-8 sm:py-9">
              <p className="mb-2.5 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <span className="text-primary">01</span>
                <span aria-hidden="true">/</span>
                <span>moudjib@omarchy</span>
              </p>

              <h1 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-[2.45rem] sm:leading-[1.1]">
                {profile.name}
              </h1>

              <p className="mt-2 font-sans text-base font-medium text-primary sm:text-lg">
                Security, Cloud &amp; Systems Engineer
              </p>

              <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-card-foreground/85">
                Hardening network infrastructure, auditing cloud posture in Go, and shipping
                production intranet software &amp; leak-free ML systems.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-primary px-3.5 py-2 font-mono text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={openCommandPalette}
                  aria-label="Open command palette"
                  className="inline-flex items-center gap-1 rounded-[4px] border border-border bg-secondary/80 px-2.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Command className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>K</span>
                </button>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-border/80 bg-bg-deep/60 px-2.5 py-2 font-mono text-xs text-card-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-border/80 bg-bg-deep/60 px-2.5 py-2 font-mono text-xs text-card-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Omarchy Neovim-style bottom statusline */}
            <div className="flex items-center justify-between border-t border-border/60 bg-bg-deep/75 px-3 py-1 font-mono text-[10px]">
              <div className="flex items-center gap-2">
                <span className="rounded-[2px] bg-primary px-1.5 py-0.5 font-bold text-primary-foreground">
                  NORMAL
                </span>
                <span className="text-accent-rose">main</span>
                <span className="text-muted-foreground">~/portfolio/index.tsx</span>
              </div>
              <span className="hidden text-muted-foreground sm:inline">ESTIN Béjaïa · 2027</span>
            </div>
          </div>

          {/* Right Tiled Window: Omarchy foot terminal (frameless) */}
          <aside
            aria-label="Portfolio terminal summary"
            data-active={focusedPane === "terminal"}
            onMouseEnter={() => setFocusedPane("terminal")}
            onFocus={() => setFocusedPane("terminal")}
            className="hypr-window hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform"
          >
            <div className="flex flex-1 flex-col justify-between p-6 font-mono text-[13px] leading-relaxed sm:p-7">
              <div>
                <p className="mb-4 flex items-center gap-2">
                  <span className="text-primary">~/portfolio</span>
                  <span className="text-accent-rose">❯</span>
                  <span className="text-foreground">whoami</span>
                  <span
                    aria-hidden="true"
                    className="terminal-cursor inline-block h-3.5 w-1.5 bg-primary"
                  />
                </p>

                <ul className="space-y-2.5">
                  {TERMINAL_LINES.map((line) => (
                    <li key={line.key} className="hero-term-line flex items-baseline gap-2.5">
                      <span className="text-muted-foreground" aria-hidden="true">
                        │
                      </span>
                      <span className={`w-[4.5rem] shrink-0 ${line.color}`}>{line.key}</span>
                      <span className="text-card-foreground">{line.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-status-live" aria-hidden="true" />
                    <span>arch · hyprland · constantine</span>
                  </span>
                  <a
                    href="#labs"
                    className="text-accent-rose transition-colors hover:text-foreground"
                  >
                    side domains →
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Row: 2 Equal Hyprland Featured Project Tiles */}
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {HERO_TILES.map((tile) => (
            <a
              key={tile.id}
              href={tile.href}
              data-active={focusedPane === tile.id}
              onMouseEnter={() => setFocusedPane(tile.id)}
              onFocus={() => setFocusedPane(tile.id)}
              className="hypr-window hypr-pane-static group flex flex-col justify-between p-5 will-change-transform sm:p-6"
            >
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <h2 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                    {tile.title}
                  </h2>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>

                <p className="font-sans text-sm leading-relaxed text-card-foreground/80">
                  {tile.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {tile.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-border/80 bg-secondary/75 px-2 py-0.5 font-mono text-[11px] text-card-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">
                  [{tile.workspace}] inspect ↓
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
