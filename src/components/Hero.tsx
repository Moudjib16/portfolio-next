"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { gsap, HYPR_EASE, useGSAP } from "@/lib/gsap";
import { smoothScrollToId } from "@/lib/scroll";

type HeroPaneId = "home" | "terminal" | "netflow-ids-xai" | "gcp-posture-scanner";

const HERO_TILES = {
  gcp: {
    id: "gcp-posture-scanner" as const,
    workspace: "04",
    title: "GCP Security Posture Scanner",
    summary:
      "Read-only Go CLI auditing GCP projects across 10 IAM, Storage, VPC firewall & Audit Log rules with offline httptest CI.",
    tags: ["Go", "GCP", "Terraform"],
    targetId: "project-gcp-posture-scanner",
  },
  netflow: {
    id: "netflow-ids-xai" as const,
    workspace: "03",
    title: "NetFlow IDS with SHAP Triage",
    summary:
      "Leakage-free intrusion detection pipeline with temporal + host-grouped splits, SOC cost analysis, and per-alert TreeSHAP.",
    tags: ["Python", "XGBoost", "SHAP"],
    targetId: "project-netflow-ids-xai",
  },
} as const;

const TERMINAL_LINES = [
  { key: "core", value: "pfSense / Suricata · UTM · TLS/PKI", color: "text-primary" },
  { key: "stack", value: "Go · GCP · Terraform · Linux", color: "text-accent-rose" },
  { key: "research", value: "XGBoost · SHAP · 0% host leak", color: "text-accent-cyan" },
  { key: "side", value: "Next.js intranet · Kotlin (Sahl) · RL", color: "text-status-live" },
] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLElement>(null);
  const rightBottomRef = useRef<HTMLAnchorElement>(null);
  const leftBottomRef = useRef<HTMLAnchorElement>(null);

  const userInteractedRef = useRef(false);
  const [focusedPane, setFocusedPane] = useState<HeroPaneId>("home");

  const setAutoFocus = (pane: HeroPaneId) => {
    if (!userInteractedRef.current) {
      setFocusedPane(pane);
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop (>= 1024px): Authentic Hyprland dwindle tiling sequence
      // 1) Window 1 takes 100% of the workspace
      // 2) Splits 50/50 -> Window 1 shrinks to left 50%, Window 2 pops into right 50%
      // 3) Splits 50 / 25 / 25 -> Window 2 shrinks to top-right 25%, Window 3 pops into bottom-right 25%
      // 4) Splits to 4 windows -> Window 1 shrinks to top-left 25%, Window 4 pops into bottom-left 25%
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const stage = stageRef.current;
        const w1 = homeRef.current;
        const w2 = terminalRef.current;
        const w3 = rightBottomRef.current;
        const w4 = leftBottomRef.current;
        if (!stage || !w1 || !w2 || !w3 || !w4) return;

        const hasDeepHash =
          typeof window !== "undefined" &&
          Boolean(window.location.hash) &&
          window.location.hash !== "#top";

        const setFinalResponsive = () => {
          gsap.set(w1, {
            position: "absolute",
            left: 0,
            top: 0,
            width: "calc(50% - 4px)",
            height: "calc(58% - 4px)",
            opacity: 1,
            scale: 1,
            pointerEvents: "auto",
          });
          gsap.set(w2, {
            position: "absolute",
            left: "calc(50% + 4px)",
            top: 0,
            width: "calc(50% - 4px)",
            height: "calc(58% - 4px)",
            opacity: 1,
            scale: 1,
            pointerEvents: "auto",
          });
          gsap.set(w4, {
            position: "absolute",
            left: 0,
            top: "calc(58% + 4px)",
            width: "calc(50% - 4px)",
            height: "calc(42% - 4px)",
            opacity: 1,
            scale: 1,
            pointerEvents: "auto",
          });
          gsap.set(w3, {
            position: "absolute",
            left: "calc(50% + 4px)",
            top: "calc(58% + 4px)",
            width: "calc(50% - 4px)",
            height: "calc(42% - 4px)",
            opacity: 1,
            scale: 1,
            pointerEvents: "auto",
          });
        };

        if (hasDeepHash) {
          setFinalResponsive();
          return;
        }

        const gap = 8;
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const halfW = (W - gap) / 2;
        const rightX = halfW + gap;
        const topH = Math.round((H - gap) * 0.58);
        const botY = topH + gap;
        const botH = H - gap - topH;

        const termLines = w2.querySelectorAll(".hero-term-line");

        // Initial positions before Stage 1
        gsap.set(w1, {
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: H,
          scale: 0.62,
          opacity: 0,
          transformOrigin: "center center",
          pointerEvents: "auto",
        });
        gsap.set(w2, {
          position: "absolute",
          left: rightX,
          top: 0,
          width: halfW,
          height: H,
          scale: 0.62,
          opacity: 0,
          transformOrigin: "center center",
          pointerEvents: "none",
        });
        gsap.set(w3, {
          position: "absolute",
          left: rightX,
          top: botY,
          width: halfW,
          height: botH,
          scale: 0.62,
          opacity: 0,
          transformOrigin: "center center",
          pointerEvents: "none",
        });
        gsap.set(w4, {
          position: "absolute",
          left: 0,
          top: botY,
          width: halfW,
          height: botH,
          scale: 0.62,
          opacity: 0,
          transformOrigin: "center center",
          pointerEvents: "none",
        });
        gsap.set(termLines, { x: 8, opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: HYPR_EASE },
          onComplete: () => {
            setFinalResponsive();
            setAutoFocus("home");
          },
        });

        // Stage 1: Window 1 pops in taking 100% of the desktop workspace
        tl.to(w1, {
          scale: 1,
          opacity: 1,
          duration: 0.48,
        })
          // Hold cleanly so the single full window reads clearly
          .addLabel("split5050", "+=0.34")
          .call(() => setAutoFocus("terminal"), [], "split5050")
          // Stage 2: 50 / 50 split — Window 1 glides to left 50%, Window 2 pops into right 50%
          .to(
            w1,
            {
              width: halfW,
              duration: 0.52,
            },
            "split5050",
          )
          .to(
            w2,
            {
              scale: 1,
              opacity: 1,
              pointerEvents: "auto",
              duration: 0.48,
            },
            "split5050+=0.03",
          )
          .to(
            termLines,
            {
              x: 0,
              opacity: 1,
              duration: 0.28,
              stagger: 0.04,
            },
            "split5050+=0.12",
          )
          // Stage 3: 50 / 25 / 25 split — Window 2 glides to top-right 25%, Window 3 pops into bottom-right 25%
          .addLabel("split502525", "+=0.34")
          .call(() => setAutoFocus("netflow-ids-xai"), [], "split502525")
          .to(
            w2,
            {
              height: topH,
              duration: 0.52,
            },
            "split502525",
          )
          .to(
            w3,
            {
              scale: 1,
              opacity: 1,
              pointerEvents: "auto",
              duration: 0.48,
            },
            "split502525+=0.03",
          )
          // Stage 4: 4 windows — Window 1 glides to top-left 25%, Window 4 pops into bottom-left 25%
          .addLabel("splitFour", "+=0.34")
          .call(() => setAutoFocus("gcp-posture-scanner"), [], "splitFour")
          .to(
            w1,
            {
              height: topH,
              duration: 0.52,
            },
            "splitFour",
          )
          .to(
            w4,
            {
              scale: 1,
              opacity: 1,
              pointerEvents: "auto",
              duration: 0.48,
            },
            "splitFour+=0.03",
          )
          .to({}, { duration: 0.3 });
      });

      // Mobile / tablet (< 1024px): clean staggered popin on stacked tiles
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const panes = [homeRef.current, terminalRef.current, leftBottomRef.current, rightBottomRef.current].filter(
          (el): el is HTMLElement => el !== null,
        );
        gsap.fromTo(
          panes,
          { scale: 0.78, opacity: 0, transformOrigin: "center center" },
          {
            scale: 1,
            opacity: 1,
            duration: 0.48,
            stagger: 0.08,
            ease: HYPR_EASE,
            clearProps: "transform,opacity",
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const handleFocusPane = (pane: HeroPaneId) => {
    userInteractedRef.current = true;
    setFocusedPane(pane);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[calc(100svh-2.5rem)] items-center py-3 sm:py-4"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-3 sm:px-4">
        <div
          ref={stageRef}
          className="grid grid-cols-1 gap-2 lg:relative lg:block lg:h-[min(calc(100svh-4.75rem),640px)] lg:min-h-[560px]"
        >
          {/* Window 1: [01/home] — starts full-size on desktop from first paint (zero 4-window flash) */}
          <div
            ref={homeRef}
            data-active={focusedPane === "home"}
            onMouseEnter={() => handleFocusPane("home")}
            onFocus={() => handleFocusPane("home")}
            className="hero-dwindle-w1 hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform lg:absolute lg:left-0 lg:top-0 lg:h-full lg:w-full"
          >
            <div className="flex flex-1 flex-col justify-center px-6 py-6 sm:px-8 sm:py-7">
              <div className="max-w-lg">
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <span className="text-primary">01</span>
                  <span aria-hidden="true">/</span>
                  <span>moudjib@omarchy</span>
                </p>

                <h1 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-[2.35rem] sm:leading-[1.1]">
                  {profile.name}
                </h1>

                <p className="mt-1.5 font-sans text-base font-medium text-primary sm:text-lg">
                  Security, Cloud &amp; Systems Engineer
                </p>

                <p className="mt-2.5 font-sans text-sm leading-relaxed text-card-foreground/85">
                  Hardening network infrastructure, auditing cloud posture in Go, and shipping
                  production intranet software &amp; leak-free ML systems.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <a
                    href="#projects"
                    onClick={(event) => {
                      event.preventDefault();
                      smoothScrollToId("projects");
                    }}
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
            <div className="flex shrink-0 items-center justify-between border-t border-border/60 bg-bg-deep/75 px-3 py-1 font-mono text-[10px]">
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

          {/* Window 2: foot terminal (50/50 split -> top-right 25%) */}
          <aside
            ref={terminalRef}
            aria-label="Portfolio terminal summary"
            data-active={focusedPane === "terminal"}
            onMouseEnter={() => handleFocusPane("terminal")}
            onFocus={() => handleFocusPane("terminal")}
            className="hero-dwindle-w2 hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform lg:pointer-events-none lg:absolute lg:left-[calc(50%+4px)] lg:top-0 lg:h-full lg:w-[calc(50%-4px)] lg:opacity-0"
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

              <div className="mt-5 border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-status-live" aria-hidden="true" />
                    <span>arch · hyprland · constantine</span>
                  </span>
                  <a
                    href="#labs"
                    onClick={(event) => {
                      event.preventDefault();
                      smoothScrollToId("labs");
                    }}
                    className="text-accent-rose transition-colors hover:text-foreground"
                  >
                    side domains →
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Window 4: GCP Security Posture Scanner (bottom-left 25%, spawns last splitting W1) */}
          <a
            ref={leftBottomRef}
            href={`#${HERO_TILES.gcp.targetId}`}
            onClick={(event) => {
              event.preventDefault();
              smoothScrollToId(HERO_TILES.gcp.targetId, { navSectionId: "projects" });
            }}
            data-active={focusedPane === HERO_TILES.gcp.id}
            onMouseEnter={() => handleFocusPane(HERO_TILES.gcp.id)}
            onFocus={() => handleFocusPane(HERO_TILES.gcp.id)}
            className="hero-dwindle-w4 hypr-pane-static group flex flex-col justify-between overflow-hidden p-5 will-change-transform sm:p-6 lg:pointer-events-none lg:absolute lg:left-0 lg:top-[calc(58%+4px)] lg:h-[calc(42%-4px)] lg:w-[calc(50%-4px)] lg:opacity-0"
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <h2 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {HERO_TILES.gcp.title}
                </h2>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>

              <p className="font-sans text-sm leading-relaxed text-card-foreground/80">
                {HERO_TILES.gcp.summary}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {HERO_TILES.gcp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-border/80 bg-secondary/75 px-2 py-0.5 font-mono text-[11px] text-card-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                [{HERO_TILES.gcp.workspace}] inspect ↓
              </span>
            </div>
          </a>

          {/* Window 3: NetFlow IDS with SHAP Triage (bottom-right 25%, spawns 3rd splitting W2 -> 50/25/25) */}
          <a
            ref={rightBottomRef}
            href={`#${HERO_TILES.netflow.targetId}`}
            onClick={(event) => {
              event.preventDefault();
              smoothScrollToId(HERO_TILES.netflow.targetId, { navSectionId: "projects" });
            }}
            data-active={focusedPane === HERO_TILES.netflow.id}
            onMouseEnter={() => handleFocusPane(HERO_TILES.netflow.id)}
            onFocus={() => handleFocusPane(HERO_TILES.netflow.id)}
            className="hero-dwindle-w3 hypr-pane-static group flex flex-col justify-between overflow-hidden p-5 will-change-transform sm:p-6 lg:pointer-events-none lg:absolute lg:left-[calc(50%+4px)] lg:top-[calc(58%+4px)] lg:h-[calc(42%-4px)] lg:w-[calc(50%-4px)] lg:opacity-0"
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <h2 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {HERO_TILES.netflow.title}
                </h2>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>

              <p className="font-sans text-sm leading-relaxed text-card-foreground/80">
                {HERO_TILES.netflow.summary}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {HERO_TILES.netflow.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-border/80 bg-secondary/75 px-2 py-0.5 font-mono text-[11px] text-card-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                [{HERO_TILES.netflow.workspace}] inspect ↓
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
