"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { Flip, gsap, HYPR_EASE, ScrollTrigger } from "@/lib/gsap";

type HeroPaneId = "home" | "terminal" | "gcp-posture-scanner" | "netflow-ids-xai";
type TilingStage = 1 | 2 | 3 | 4;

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
  const gridRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLElement>(null);
  const tile3Ref = useRef<HTMLAnchorElement>(null);
  const tile4Ref = useRef<HTMLAnchorElement>(null);

  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const userInteractedRef = useRef(false);
  const prevStageRef = useRef<TilingStage>(1);

  const [stage, setStage] = useState<TilingStage>(1);
  const [focusedPane, setFocusedPane] = useState<HeroPaneId>("home");

  // Schedule Hyprland dwindle tiling sequence on desktop:
  // 1) Home window opens occupying the workspace
  // 2) Splits horizontally -> Terminal pops in on the right
  // 3) Splits vertically -> Tile 3 pops in across the bottom
  // 4) Bottom splits horizontally -> Tile 4 pops in on bottom-right
  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const isDesktop =
      typeof window !== "undefined" && window.matchMedia?.("(min-width: 1024px)").matches;
    const hasDeepHash =
      typeof window !== "undefined" &&
      Boolean(window.location.hash) &&
      window.location.hash !== "#top";

    if (reducedMotion || hasDeepHash) {
      const raf = window.requestAnimationFrame(() => {
        prevStageRef.current = 4;
        setStage(4);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    if (!isDesktop) {
      // On mobile/tablet stacked layouts, show all tiles immediately and play a clean popin stagger
      const raf = window.requestAnimationFrame(() => {
        prevStageRef.current = 4;
        setStage(4);
        window.requestAnimationFrame(() => {
          const panes = [homeRef.current, terminalRef.current, tile3Ref.current, tile4Ref.current].filter(
            (el): el is HTMLElement => el !== null,
          );
          gsap.fromTo(
            panes,
            { scale: 0.78, opacity: 0, transformOrigin: "center center" },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: HYPR_EASE,
              clearProps: "transform,opacity",
            },
          );
        });
      });
      return () => window.cancelAnimationFrame(raf);
    }

    // Desktop Hyprland dwindle sequence
    if (homeRef.current) {
      gsap.fromTo(
        homeRef.current,
        { scale: 0.68, opacity: 0, transformOrigin: "center center" },
        {
          scale: 1,
          opacity: 1,
          duration: 0.48,
          ease: HYPR_EASE,
          clearProps: "transform,opacity",
        },
      );
    }

    const advanceTo = (next: TilingStage, activeTarget: HeroPaneId) => {
      const existing = [
        homeRef.current,
        next > 2 ? terminalRef.current : null,
        next > 3 ? tile3Ref.current : null,
      ].filter((el): el is HTMLElement => el !== null);

      flipStateRef.current = Flip.getState(existing);
      setStage(next);
      if (!userInteractedRef.current) {
        setFocusedPane(activeTarget);
      }
    };

    const t2 = window.setTimeout(() => advanceTo(2, "terminal"), 580);
    const t3 = window.setTimeout(() => advanceTo(3, "gcp-posture-scanner"), 1120);
    const t4 = window.setTimeout(() => advanceTo(4, "netflow-ids-xai"), 1620);
    const tSettle = window.setTimeout(() => {
      if (!userInteractedRef.current) {
        setFocusedPane("home");
      }
      ScrollTrigger.refresh();
    }, 2200);

    return () => {
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(tSettle);
    };
  }, []);

  // Synchronously FLIP existing windows into their new dwindle split & popin the incoming window
  useLayoutEffect(() => {
    const prev = prevStageRef.current;
    prevStageRef.current = stage;
    if (stage <= prev) return;

    const flipState = flipStateRef.current;
    flipStateRef.current = null;

    if (flipState) {
      Flip.from(flipState, {
        duration: 0.48,
        ease: HYPR_EASE,
        scale: false,
        simple: true,
        clearProps: "transform,width,height,left,top",
      });
    }

    const incoming =
      stage === 2
        ? terminalRef.current
        : stage === 3
          ? tile3Ref.current
          : stage === 4
            ? tile4Ref.current
            : null;

    if (incoming) {
      gsap.fromTo(
        incoming,
        { scale: 0.66, opacity: 0, transformOrigin: "center center" },
        {
          scale: 1,
          opacity: 1,
          duration: 0.46,
          ease: HYPR_EASE,
          clearProps: "transform,opacity",
        },
      );
    }

    if (stage === 2 && terminalRef.current) {
      const lines = terminalRef.current.querySelectorAll(".hero-term-line");
      if (lines.length > 0) {
        gsap.fromTo(
          lines,
          { x: 8, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.32,
            stagger: 0.045,
            delay: 0.1,
            ease: HYPR_EASE,
            clearProps: "transform,opacity",
          },
        );
      }
    }
  }, [stage]);

  const handleFocusPane = (pane: HeroPaneId) => {
    userInteractedRef.current = true;
    setFocusedPane(pane);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  // Dwindle grid spans per stage on desktop (lg+):
  // Stage 1: [home: 2x2]
  // Stage 2: [home: 1x2] [terminal: 1x2]
  // Stage 3: [home: 1x1] [terminal: 1x1] / [tile3: 2x1]
  // Stage 4: [home: 1x1] [terminal: 1x1] / [tile3: 1x1] [tile4: 1x1]
  const homeSpan =
    stage === 1
      ? "lg:col-span-2 lg:row-span-2"
      : stage === 2
        ? "lg:col-span-1 lg:row-span-2"
        : "lg:col-span-1 lg:row-span-1";

  const terminalSpan =
    stage < 2
      ? "hidden"
      : stage === 2
        ? "lg:col-span-1 lg:row-span-2"
        : "lg:col-span-1 lg:row-span-1";

  const tile3Span =
    stage < 3
      ? "hidden"
      : stage === 3
        ? "lg:col-span-2 lg:row-span-1"
        : "lg:col-span-1 lg:row-span-1";

  const tile4Span = stage < 4 ? "hidden" : "lg:col-span-1 lg:row-span-1";

  const tile3 = HERO_TILES[0];
  const tile4 = HERO_TILES[1];

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-2.5rem)] items-center py-3 sm:py-4"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-3 sm:px-4">
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-2 lg:min-h-[540px] lg:grid-cols-2 lg:grid-rows-[minmax(320px,1fr)_minmax(196px,auto)]"
        >
          {/* Window 1: [01/home] — opens first taking the workspace, then splits smoothly */}
          <div
            ref={homeRef}
            data-active={focusedPane === "home"}
            onMouseEnter={() => handleFocusPane("home")}
            onFocus={() => handleFocusPane("home")}
            className={`hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform ${homeSpan}`}
          >
            <div className="flex flex-1 flex-col justify-center px-6 py-7 sm:px-8 sm:py-9">
              <div className="max-w-lg">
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

                <p className="mt-3 font-sans text-sm leading-relaxed text-card-foreground/85">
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
            </div>

            {/* Neovim-style bottom statusline */}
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

          {/* Window 2: foot terminal — spawns via horizontal dwindle split */}
          <aside
            ref={terminalRef}
            aria-label="Portfolio terminal summary"
            data-active={focusedPane === "terminal"}
            onMouseEnter={() => handleFocusPane("terminal")}
            onFocus={() => handleFocusPane("terminal")}
            className={`hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform ${terminalSpan}`}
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

          {/* Window 3: Featured tile 1 — spawns via vertical split below */}
          <a
            ref={tile3Ref}
            href={tile3.href}
            data-active={focusedPane === tile3.id}
            onMouseEnter={() => handleFocusPane(tile3.id)}
            onFocus={() => handleFocusPane(tile3.id)}
            className={`hypr-pane-static group flex flex-col justify-between p-5 will-change-transform sm:p-6 ${tile3Span}`}
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <h2 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {tile3.title}
                </h2>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>

              <p className="max-w-xl font-sans text-sm leading-relaxed text-card-foreground/80">
                {tile3.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {tile3.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-border/80 bg-secondary/75 px-2 py-0.5 font-mono text-[11px] text-card-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                [{tile3.workspace}] inspect ↓
              </span>
            </div>
          </a>

          {/* Window 4: Featured tile 2 — splits Window 3 horizontally */}
          <a
            ref={tile4Ref}
            href={tile4.href}
            data-active={focusedPane === tile4.id}
            onMouseEnter={() => handleFocusPane(tile4.id)}
            onFocus={() => handleFocusPane(tile4.id)}
            className={`hypr-pane-static group flex flex-col justify-between p-5 will-change-transform sm:p-6 ${tile4Span}`}
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <h2 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {tile4.title}
                </h2>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>

              <p className="font-sans text-sm leading-relaxed text-card-foreground/80">
                {tile4.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {tile4.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-border/80 bg-secondary/75 px-2 py-0.5 font-mono text-[11px] text-card-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                [{tile4.workspace}] inspect ↓
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
