"use client";

import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { gsap, HYPR_EASE, HYPR_WINDOW, useGSAP } from "@/lib/gsap";

const HERO_TILES = [
  {
    id: "gcp-posture-scanner",
    title: "GCP Security Posture Scanner",
    badge: "CI PASS",
    badgeTone: "live" as const,
    summary:
      "Read-only Go CLI auditing GCP projects across 10 IAM, Storage, VPC firewall & Audit Log rules with offline httptest CI.",
    tags: ["Go", "GCP", "Terraform"],
    href: "#project-gcp-posture-scanner",
  },
  {
    id: "netflow-ids-xai",
    title: "NetFlow IDS with SHAP Triage",
    badge: "Recall @ 1% FPR",
    badgeTone: "primary" as const,
    summary:
      "Leakage-free intrusion detection pipeline with temporal + host-grouped splits, SOC cost analysis, and per-alert TreeSHAP.",
    tags: ["Python", "XGBoost", "SHAP"],
    href: "#project-netflow-ids-xai",
  },
] as const;

const TERMINAL_LINES = [
  { key: "core", value: "pfSense / Suricata · UTM · TLS/PKI" },
  { key: "stack", value: "Go · GCP · Terraform · Linux" },
  { key: "research", value: "XGBoost · SHAP · 0% host leak" },
  { key: "side", value: "Next.js intranet · Kotlin (Sahl) · RL" },
] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: HYPR_EASE } });

        tl.from(".hypr-window", {
          y: 18,
          scale: 0.982,
          opacity: 0,
          duration: HYPR_WINDOW + 0.08,
          stagger: 0.075,
          clearProps: "transform,opacity",
        }).from(
          ".hero-term-line",
          {
            x: 8,
            opacity: 0,
            duration: 0.38,
            stagger: 0.055,
            clearProps: "transform,opacity",
          },
          "-=0.42",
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
      className="relative flex min-h-[calc(100svh-4rem)] items-center py-6 sm:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-5">
        {/* Top Row: Hyprland 2-Pane Tiled Split */}
        <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">
          {/* Active Window: [01/home] */}
          <div className="hypr-window flex flex-col overflow-hidden rounded-xl border border-primary/80 bg-card/80 backdrop-blur-md will-change-transform">
            <div className="flex items-center justify-between border-b border-border/70 bg-secondary/45 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">[01/home]</span>
            </div>

            <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:px-8 sm:py-10">
              <h1 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-[2.45rem] sm:leading-[1.12]">
                {profile.name}
              </h1>

              <p className="mt-2 font-sans text-base font-medium text-primary sm:text-lg">
                Security, Cloud &amp; Systems Engineer
              </p>

              <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-muted-foreground">
                Hardening network infrastructure, auditing cloud posture in Go, and shipping
                production intranet software &amp; leak-free ML systems.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-sans text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={openCommandPalette}
                  aria-label="Open command palette"
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-secondary/75 px-3 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
                >
                  <Command className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>K</span>
                </button>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/45 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/45 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Tiled Window: ~/portfolio terminal */}
          <aside
            aria-label="Portfolio terminal summary"
            className="hypr-window flex flex-col overflow-hidden rounded-xl border border-border/90 bg-card/75 backdrop-blur-md will-change-transform"
          >
            <div className="grid grid-cols-[auto_1fr_auto] items-center border-b border-border/70 bg-secondary/45 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
              </div>
              <span className="text-center font-mono text-[11px] text-muted-foreground">
                ~/portfolio
              </span>
              <span className="font-mono text-[10px] text-status-live">estin · 2027</span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 font-mono text-[13px] leading-relaxed sm:p-7">
              <div>
                <p className="mb-4 flex items-center gap-2">
                  <span className="text-primary">~/portfolio</span>
                  <span className="text-accent-rose">❯</span>
                  <span className="text-foreground">whoami</span>
                  <span
                    aria-hidden="true"
                    className="terminal-cursor inline-block h-3.5 w-1.5 bg-primary/80"
                  />
                </p>

                <ul className="space-y-2.5">
                  {TERMINAL_LINES.map((line) => (
                    <li key={line.key} className="hero-term-line flex items-baseline gap-2.5">
                      <span className="text-muted-foreground/70" aria-hidden="true">
                        ·
                      </span>
                      <span className="shrink-0 text-primary">{line.key}:</span>
                      <span className="text-foreground/95">{line.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3.5 text-[11px] text-muted-foreground">
                <span>omarchy · hyprland · constantine</span>
                <a
                  href="#labs"
                  className="text-accent-rose transition-colors hover:text-foreground"
                >
                  side domains →
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Row: 2 Equal Hyprland Featured Project Tiles */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {HERO_TILES.map((tile) => (
            <a
              key={tile.id}
              href={tile.href}
              className="hypr-window group flex flex-col justify-between rounded-xl border border-border/90 bg-card/75 p-5 backdrop-blur-md transition-colors duration-200 hover:border-primary/70 will-change-transform sm:p-6"
            >
              <div>
                <div className="mb-2.5 flex items-start justify-between gap-3">
                  <h2 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                    {tile.title}
                  </h2>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      tile.badgeTone === "live"
                        ? "bg-status-live/20 text-status-live border border-status-live/40"
                        : "bg-primary/20 text-primary border border-primary/40"
                    }`}
                  >
                    {tile.badge}
                  </span>
                </div>

                <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                  {tile.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {tile.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/80 bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
