"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Command } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { isDesktopUnlocked } from "@/lib/boot";
import { gsap, HYPR_EASE } from "@/lib/gsap";
import { UI_COPY, useLocale } from "@/lib/i18n";
import { smoothScrollToId } from "@/lib/scroll";

type HeroPaneId = "home" | "terminal" | "fastfetch" | "life";

const TERMINAL_LINES = [
  { key: "core", value: "pfSense / Suricata · UTM · TLS/PKI", color: "text-primary" },
  { key: "stack", value: "Go · GCP · Terraform · Linux", color: "text-accent-rose" },
  { key: "research", value: "XGBoost · SHAP · 0% host leak", color: "text-accent-cyan" },
  { key: "side", value: "Next.js intranet · Kotlin (Sahl) · RL", color: "text-status-live" },
] as const;

const FASTFETCH_ROWS = [
  { label: "OS", value: "Arch Linux · Hyprland", color: "text-primary" },
  { label: "Host", value: "ESTIN Béjaïa · Class of 2027", color: "text-accent-rose" },
  { label: "Home", value: "Constantine, Algeria", color: "text-accent-cyan" },
  { label: "Shell", value: "zsh · foot · neovim", color: "text-status-live" },
  { label: "Lab", value: "pfSense UTM · VLANs · custom PCs", color: "text-accent-yellow" },
  { label: "CTF", value: "55 picoCTF · NexTrace 2025", color: "text-primary" },
] as const;

const LIFE_LINES = [
  { key: "hardware", value: "PC repairs, custom builds & console modding", color: "text-primary" },
  { key: "ricing", value: "Arch Linux daily driver, tiling & scripts", color: "text-accent-rose" },
  { key: "games", value: "Soulsborne, tight platformers & story indies", color: "text-accent-cyan" },
  { key: "offline", value: "Five-a-side football & regular chess", color: "text-status-live" },
] as const;

const PALETTE_SWATCHES = [
  "bg-accent-red",
  "bg-accent-yellow",
  "bg-status-live",
  "bg-accent-cyan",
  "bg-primary",
  "bg-accent-rose",
  "bg-foreground",
  "bg-muted-foreground",
] as const;

const ARCH_ASCII = [
  "      /\\      ",
  "     /  \\     ",
  "    /\\   \\    ",
  "   /  __  \\   ",
  "  /  /  \\  \\  ",
  " /__/    \\__\\ ",
] as const;

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLElement>(null);
  const fastfetchRef = useRef<HTMLElement>(null);
  const lifeRef = useRef<HTMLElement>(null);

  const locale = useLocale();
  const copy = UI_COPY[locale];
  const userInteractedRef = useRef(false);
  const [focusedPane, setFocusedPane] = useState<HeroPaneId>("home");

  useEffect(() => {
    const stage = stageRef.current;
    const w1 = homeRef.current;
    const w2 = terminalRef.current;
    const w3 = fastfetchRef.current;
    const w4 = lifeRef.current;
    if (!stage || !w1 || !w2 || !w3 || !w4) return;

    const allPanes: Record<HeroPaneId, HTMLElement> = {
      home: w1,
      terminal: w2,
      fastfetch: w3,
      life: w4,
    };

    const setDomActive = (active: HeroPaneId) => {
      if (userInteractedRef.current) return;
      (Object.keys(allPanes) as HeroPaneId[]).forEach((key) => {
        allPanes[key].setAttribute("data-active", key === active ? "true" : "false");
      });
    };

    const setFinalResponsive = () => {
      gsap.set(w1, {
        position: "absolute",
        left: 0,
        top: 0,
        width: "calc(50% - 4px)",
        height: "calc(56% - 4px)",
        opacity: 1,
        scale: 1,
        pointerEvents: "auto",
      });
      gsap.set(w2, {
        position: "absolute",
        left: "calc(50% + 4px)",
        top: 0,
        width: "calc(50% - 4px)",
        height: "calc(56% - 4px)",
        opacity: 1,
        scale: 1,
        pointerEvents: "auto",
      });
      gsap.set(w4, {
        position: "absolute",
        left: 0,
        top: "calc(56% + 4px)",
        width: "calc(50% - 4px)",
        height: "calc(44% - 4px)",
        opacity: 1,
        scale: 1,
        pointerEvents: "auto",
      });
      gsap.set(w3, {
        position: "absolute",
        left: "calc(50% + 4px)",
        top: "calc(56% + 4px)",
        width: "calc(50% - 4px)",
        height: "calc(44% - 4px)",
        opacity: 1,
        scale: 1,
        pointerEvents: "auto",
      });
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktopStage = window.matchMedia("(min-width: 768px)").matches;

    if (reducedMotion) {
      if (isDesktopStage) setFinalResponsive();
      return;
    }

    if (!isDesktopStage) {
      const panes = [w1, w2, w4, w3];
      let mobileTween: gsap.core.Tween | null = null;
      let mobileTimer = 0;

      const playMobile = () => {
        mobileTween?.kill();
        mobileTimer = window.setTimeout(() => {
          mobileTween = gsap.fromTo(
            panes,
            { scale: 0.78, opacity: 0, transformOrigin: "center center" },
            {
              scale: 1,
              opacity: 1,
              duration: 0.36,
              stagger: 0.06,
              ease: "back.out(1.18)",
              clearProps: "transform,opacity",
            },
          );
        }, 220);
      };

      const hideMobile = () => {
        mobileTween?.kill();
        window.clearTimeout(mobileTimer);
        gsap.set(panes, { opacity: 0 });
      };

      if (isDesktopUnlocked()) {
        playMobile();
      } else {
        hideMobile();
      }

      window.addEventListener("portfolio:desktop-unlocked", playMobile);
      window.addEventListener("portfolio:lock-screen", hideMobile);
      return () => {
        window.clearTimeout(mobileTimer);
        window.removeEventListener("portfolio:desktop-unlocked", playMobile);
        window.removeEventListener("portfolio:lock-screen", hideMobile);
        mobileTween?.kill();
      };
    }

    if (window.scrollY > 360) {
      setFinalResponsive();
      return;
    }

    let tl: gsap.core.Timeline | null = null;
    let raf1 = 0;
    let raf2 = 0;
    let started = false;

    const startSequence = (force = false) => {
      if (started && !force) return;
      started = true;
      tl?.kill();
      userInteractedRef.current = false;

      const gap = 8;
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (W < 300 || H < 300) {
        setFinalResponsive();
        return;
      }

      const halfW = (W - gap) / 2;
      const rightX = halfW + gap;
      const topH = Math.round((H - gap) * 0.56);
      const botY = topH + gap;
      const botH = H - gap - topH;

      const termLines = w2.querySelectorAll(".hero-term-line");
      const fetchLines = w3.querySelectorAll(".hero-fetch-line");
      const lifeLines = w4.querySelectorAll(".hero-life-line");

      // Stage 1: ONLY Window 1 fills 100% of the workspace (pops in cleanly after Navbar + Dock arrive)
      gsap.set(w1, {
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        x: 0,
        y: 0,
        scale: 0.68,
        opacity: 0,
        zIndex: 30,
        transformOrigin: "center center",
        pointerEvents: "auto",
      });
      // Child windows start tucked inside their parent cell so they physically eject outward on split (Agar.io style)
      gsap.set(w2, {
        position: "absolute",
        left: rightX,
        top: 0,
        width: halfW,
        height: H,
        x: -Math.round(halfW * 0.55),
        y: 0,
        scaleX: 0.72,
        scaleY: 0.9,
        opacity: 0,
        zIndex: 20,
        transformOrigin: "left center",
        pointerEvents: "none",
      });
      gsap.set(w3, {
        position: "absolute",
        left: rightX,
        top: botY,
        width: halfW,
        height: botH,
        x: 0,
        y: -Math.round(botH * 0.75),
        scaleX: 0.9,
        scaleY: 0.65,
        opacity: 0,
        zIndex: 10,
        transformOrigin: "center top",
        pointerEvents: "none",
      });
      gsap.set(w4, {
        position: "absolute",
        left: 0,
        top: botY,
        width: halfW,
        height: botH,
        x: 0,
        y: -Math.round(botH * 0.75),
        scaleX: 0.9,
        scaleY: 0.65,
        opacity: 0,
        zIndex: 10,
        transformOrigin: "center top",
        pointerEvents: "none",
      });
      gsap.set([termLines, fetchLines, lifeLines], { x: 6, opacity: 0 });
      setDomActive("home");

      // Fast Agar.io-inspired Hyprland split sequence:
      // 1) W1 pops in (100%)
      // 2) W1 splits horizontally -> W2 shoots rightward out of W1 (50 / 50)
      // 3) W2 splits vertically -> W3 (fastfetch) shoots downward out of W2 (50 / 25 / 25)
      // 4) W1 splits vertically -> W4 (life) shoots downward out of W1 (4 windows)
      tl = gsap.timeline({
        onComplete: () => {
          gsap.set([w1, w2, w3, w4], { clearProps: "x,y,scaleX,scaleY,zIndex" });
          setFinalResponsive();
          if (!userInteractedRef.current) {
            setDomActive("home");
            setFocusedPane("home");
          }
        },
      });

      tl.to(w1, {
        scale: 1,
        opacity: 1,
        duration: 0.22,
        ease: "back.out(1.22)",
      })
        // Rapid Super+Enter spam cadence (~0.15s between splits, overlapping smoothly mid-flight)
        // TAP 1: 50 / 50 horizontal split — W2 shoots rightward out of W1
        .addLabel("split5050", "+=0.12")
        .call(() => setDomActive("terminal"), [], "split5050")
        .to(
          w1,
          { width: halfW, duration: 0.3, ease: "expo.out" },
          "split5050",
        )
        .to(
          w2,
          {
            x: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            pointerEvents: "auto",
            duration: 0.32,
            ease: "back.out(1.2)",
          },
          "split5050",
        )
        .to(
          termLines,
          { x: 0, opacity: 1, duration: 0.16, stagger: 0.018, ease: HYPR_EASE },
          "split5050+=0.06",
        )
        // TAP 2 (+0.15s): 50 / 25 / 25 vertical split — W3 shoots downward out of W2
        .addLabel("split502525", "split5050+=0.15")
        .call(() => setDomActive("fastfetch"), [], "split502525")
        .to(
          w2,
          { height: topH, duration: 0.3, ease: "expo.out" },
          "split502525",
        )
        .to(
          w3,
          {
            y: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            pointerEvents: "auto",
            duration: 0.32,
            ease: "back.out(1.2)",
          },
          "split502525",
        )
        .to(
          fetchLines,
          { x: 0, opacity: 1, duration: 0.15, stagger: 0.015, ease: HYPR_EASE },
          "split502525+=0.06",
        )
        // TAP 3 (+0.15s): 4 windows — W4 shoots downward out of W1
        .addLabel("splitFour", "split502525+=0.15")
        .call(() => setDomActive("life"), [], "splitFour")
        .to(
          w1,
          { height: topH, duration: 0.3, ease: "expo.out" },
          "splitFour",
        )
        .to(
          w4,
          {
            y: 0,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            pointerEvents: "auto",
            duration: 0.32,
            ease: "back.out(1.2)",
          },
          "splitFour",
        )
        .to(
          lifeLines,
          { x: 0, opacity: 1, duration: 0.15, stagger: 0.018, ease: HYPR_EASE },
          "splitFour+=0.06",
        )
        .to({}, { duration: 0.08 });
    };

    const hideAllForLock = () => {
      tl?.kill();
      started = false;
      gsap.set([w1, w2, w3, w4], { opacity: 0, pointerEvents: "none" });
    };

    const scheduleStart = (delayMs = 0) => {
      if (delayMs > 0) {
        const tid = window.setTimeout(() => {
          raf1 = window.requestAnimationFrame(() => startSequence(true));
        }, delayMs);
        delayTimers.push(tid);
      } else {
        raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => startSequence(true));
        });
      }
    };

    const delayTimers: number[] = [];

    const onUnlocked = () => {
      // Let Navbar (top) and Dock (bottom) slide in first (~260ms), then pop Big Window -> rapid Super+Enter splits
      scheduleStart(260);
    };

    const onReplay = () => {
      if (window.matchMedia("(min-width: 768px)").matches) {
        startSequence(true);
      }
    };

    window.addEventListener("portfolio:desktop-unlocked", onUnlocked);
    window.addEventListener("portfolio:lock-screen", hideAllForLock);
    window.addEventListener("portfolio:replay-hero", onReplay);

    if (isDesktopUnlocked()) {
      scheduleStart(0);
    } else {
      hideAllForLock();
    }

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      delayTimers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("portfolio:desktop-unlocked", onUnlocked);
      window.removeEventListener("portfolio:lock-screen", hideAllForLock);
      window.removeEventListener("portfolio:replay-hero", onReplay);
      tl?.kill();
    };
  }, []);

  const handleFocusPane = (pane: HeroPaneId) => {
    userInteractedRef.current = true;
    setFocusedPane(pane);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-palette"));
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-2.5rem)] items-center py-3 sm:py-4"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-3 sm:px-4">
        <div
          ref={stageRef}
          className="grid grid-cols-1 gap-2 md:relative md:block md:h-[min(calc(100svh-4.75rem),650px)] md:min-h-[560px]"
        >
          {/* Window 1: [01/home] */}
          <div
            ref={homeRef}
            data-active={focusedPane === "home"}
            onMouseEnter={() => handleFocusPane("home")}
            onFocus={() => handleFocusPane("home")}
            className="hero-dwindle-w1 hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform md:absolute md:left-0 md:top-0 md:h-full md:w-full"
          >
            <div className="flex flex-1 flex-col justify-center px-6 py-6 sm:px-8 sm:py-7">
              <div className="max-w-lg">
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <span className="text-primary">01</span>
                  <span aria-hidden="true">/</span>
                  <span>moudjib@arch</span>
                </p>

                <h1 className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-[2.35rem] sm:leading-[1.1]">
                  {profile.name}
                </h1>

                <p className="mt-1.5 font-sans text-base font-medium text-primary sm:text-lg">
                  {copy.heroRole}
                </p>

                <p className="mt-2.5 font-sans text-sm leading-relaxed text-card-foreground/90">
                  {copy.heroSummary}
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
                    <span>{copy.exploreProjects}</span>
                    <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={openCommandPalette}
                    aria-label="Open command palette"
                    className="inline-flex items-center gap-1 rounded-[4px] border border-border bg-secondary/75 px-2.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Command className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>K</span>
                  </button>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-border/80 bg-bg-deep/55 px-2.5 py-2 font-mono text-xs text-card-foreground transition-colors hover:border-primary hover:text-foreground"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-border/80 bg-bg-deep/55 px-2.5 py-2 font-mono text-xs text-card-foreground transition-colors hover:border-primary hover:text-foreground"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Neovim-style bottom statusline */}
            <div className="flex shrink-0 items-center justify-between border-t border-border/60 bg-bg-deep/65 px-3 py-1 font-mono text-[10px]">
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

          {/* Window 2: ~/portfolio whoami terminal */}
          <aside
            ref={terminalRef}
            aria-label="Portfolio terminal summary"
            data-active={focusedPane === "terminal"}
            onMouseEnter={() => handleFocusPane("terminal")}
            onFocus={() => handleFocusPane("terminal")}
            className="hero-dwindle-w2 hypr-pane-static flex flex-col justify-between overflow-hidden will-change-transform md:pointer-events-none md:absolute md:left-[calc(50%+4px)] md:top-0 md:h-full md:w-[calc(50%-4px)] md:opacity-0"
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
                    {copy.sideDomainsLink}
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Window 4 (Bottom-Left): ~/life beyond-code terminal */}
          <aside
            ref={lifeRef}
            aria-label="Beyond the code personal profile"
            data-active={focusedPane === "life"}
            onMouseEnter={() => handleFocusPane("life")}
            onFocus={() => handleFocusPane("life")}
            className="hero-dwindle-w4 hypr-pane-static flex flex-col justify-between overflow-hidden p-5 font-mono text-xs leading-relaxed will-change-transform sm:px-6 sm:py-5 md:pointer-events-none md:absolute md:left-0 md:top-[calc(56%+4px)] md:h-[calc(44%-4px)] md:w-[calc(50%-4px)] md:opacity-0"
          >
            <div>
              <p className="mb-3 flex items-center gap-2 text-[12px]">
                <span className="text-primary">~/life</span>
                <span className="text-accent-rose">❯</span>
                <span className="text-foreground">cat beyond-code.txt</span>
              </p>

              <ul className="space-y-1.5 text-[12px]">
                {LIFE_LINES.map((line) => (
                  <li key={line.key} className="hero-life-line flex items-baseline gap-2">
                    <span className="text-muted-foreground" aria-hidden="true">
                      ·
                    </span>
                    <span className={`w-[4.7rem] shrink-0 ${line.color}`}>{line.key}</span>
                    <span className="truncate text-card-foreground" title={line.value}>
                      {line.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-2.5 text-[10px] text-muted-foreground">
              <span>lang: ar (native) · fr B2 · en C1</span>
              <span className="text-status-live">uptime: since 2022</span>
            </div>
          </aside>

          {/* Window 3 (Bottom-Right): fastfetch Arch Linux system & life card */}
          <aside
            ref={fastfetchRef}
            aria-label="Fastfetch Arch Linux and personal overview"
            data-active={focusedPane === "fastfetch"}
            onMouseEnter={() => handleFocusPane("fastfetch")}
            onFocus={() => handleFocusPane("fastfetch")}
            className="hero-dwindle-w3 hypr-pane-static flex flex-col justify-between overflow-hidden p-5 font-mono text-xs leading-snug will-change-transform sm:px-6 sm:py-5 md:pointer-events-none md:absolute md:left-[calc(50%+4px)] md:top-[calc(56%+4px)] md:h-[calc(44%-4px)] md:w-[calc(50%-4px)] md:opacity-0"
          >
            <div className="flex items-start gap-4">
              {/* Compact Arch ASCII emblem */}
              <pre
                aria-hidden="true"
                className="hidden shrink-0 select-none pt-1 font-mono text-[11px] leading-[1.2] text-primary sm:block"
              >
                {ARCH_ASCII.join("\n")}
              </pre>

              <div className="min-w-0 flex-1">
                <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold">
                  <span className="text-primary">moudjib</span>
                  <span className="text-muted-foreground">@</span>
                  <span className="text-accent-rose">archlinux</span>
                  <span className="ml-auto text-[10px] font-normal text-muted-foreground">
                    fastfetch
                  </span>
                </p>
                <div className="mb-2 h-px w-full bg-border/60" aria-hidden="true" />

                <ul className="space-y-1 text-[11.5px]">
                  {FASTFETCH_ROWS.map((row) => (
                    <li key={row.label} className="hero-fetch-line flex items-baseline gap-2">
                      <span className={`w-11 shrink-0 font-semibold ${row.color}`}>
                        {row.label}
                      </span>
                      <span className="truncate text-card-foreground" title={row.value}>
                        {row.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Classic fastfetch terminal color palette bar */}
            <div className="mt-2.5 flex items-center justify-between border-t border-border/50 pt-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {PALETTE_SWATCHES.map((swatch) => (
                  <span key={swatch} className={`h-2.5 w-2.5 rounded-[2px] ${swatch}`} />
                ))}
              </div>
              <span className="text-[10px] text-muted-foreground">wm: hyprland · dwindle</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
