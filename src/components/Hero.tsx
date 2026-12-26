"use client";

import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { gsap, HYPR_EASE, HYPR_WINDOW, useGSAP } from "@/lib/gsap";

const IDENTITY_ITEMS = [
  { label: "Security · Cloud · Net", highlight: true },
  { label: "ESTIN Béjaïa '27", highlight: false },
  { label: "Constantine, DZ", highlight: false },
] as const;

const VERIFIED_SNAPSHOT = [
  {
    label: "Perimeter UTM",
    summary: "pfSense 2.7 + Suricata IPS/IDS, Squid TLS CA, nmap-verified",
    href: "#project-university-utm",
  },
  {
    label: "Cloud Security (Go)",
    summary: "GCP Posture Scanner — 10 read-only rules, httptest CI, Terraform lab",
    href: "#project-gcp-posture-scanner",
  },
  {
    label: "ML Security (SHAP)",
    summary: "NetFlow IDS — 0% host-leak temporal split, Recall @ 1% FPR triage",
    href: "#project-netflow-ids-xai",
  },
  {
    label: "Systems / Go",
    summary: "BitTorrent v1 CLI (~2,200 LOC, pipelined TCP, 29 offline tests)",
    href: "#project-bittorrent-go",
  },
] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: HYPR_EASE } });

        tl.from(".hero-pane", {
          y: 18,
          scale: 0.985,
          opacity: 0,
          duration: HYPR_WINDOW + 0.08,
          stagger: 0.08,
          clearProps: "transform,opacity",
        })
          .from(
            ".hero-stagger",
            {
              y: 12,
              opacity: 0,
              duration: 0.45,
              stagger: 0.05,
              clearProps: "transform,opacity",
            },
            "-=0.4",
          )
          .from(
            ".hero-proof-item",
            {
              x: 10,
              opacity: 0,
              duration: 0.4,
              stagger: 0.05,
              clearProps: "transform,opacity",
            },
            "-=0.38",
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-border/70 py-10 sm:py-16"
    >
      <div className="hero-blueprint-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-5">
        <div className="grid gap-4 lg:grid-cols-[1.22fr_0.78fr] lg:items-stretch">
          <div className="hero-pane flex flex-col justify-between rounded-lg border border-primary/55 bg-card/90 p-6 sm:p-8 will-change-transform">
            <div>
              <div className="hero-stagger mb-6 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-md border border-border bg-background/75 px-3 py-1.5 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-status-live">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status-live" />
                  <span className="font-semibold">ONLINE</span>
                </span>
                {IDENTITY_ITEMS.map((item) => (
                  <span key={item.label} className="inline-flex items-center gap-2.5">
                    <span className="text-border" aria-hidden="true">
                      ·
                    </span>
                    <span className={item.highlight ? "text-primary" : "text-muted-foreground"}>
                      {item.label}
                    </span>
                  </span>
                ))}
              </div>

              <h1 className="hero-stagger mb-4 font-sans text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-[3.1rem]">
                {profile.heroHeadline.map((line) => (
                  <span
                    key={line.text}
                    className={`block ${line.muted ? "text-muted-foreground" : "text-foreground"}`}
                  >
                    {line.text}
                  </span>
                ))}
              </h1>

              <p className="hero-stagger mb-3 max-w-xl font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                Primary focus in network defense, cloud security, Linux infrastructure, and Go
                systems tooling — backed by university and hospital deployments.
              </p>

              <p className="hero-stagger mb-7 max-w-xl font-mono text-xs leading-relaxed text-accent-rose/90">
                Side domains: full-stack intranet software (Next.js/PostgreSQL), offline-first
                Android (Kotlin), and applied ML/RL.
              </p>
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 font-sans text-sm font-semibold text-background transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>View Systems Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/70 px-4 py-2 font-sans text-sm font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </a>

              <div className="flex items-center gap-2 sm:pl-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <aside
            aria-label="Verified systems snapshot"
            className="hero-pane flex flex-col justify-between rounded-lg border border-border bg-card/85 p-5 sm:p-6 will-change-transform"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-border/80 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h2 className="font-mono text-xs font-semibold text-foreground">
                    ~/moudjib <span className="text-primary">❯</span> status
                  </h2>
                </div>
                <span className="rounded border border-status-live/35 bg-status-live/10 px-2 py-0.5 font-mono text-[10px] font-medium text-status-live">
                  4 PROOFS
                </span>
              </div>

              <ul className="divide-y divide-border/70">
                {VERIFIED_SNAPSHOT.map((item) => (
                  <li key={item.label} className="hero-proof-item">
                    <a
                      href={item.href}
                      className="group flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-1 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-primary transition-colors group-hover:text-foreground">
                          {item.label}
                        </p>
                        <p className="mt-0.5 font-sans text-xs leading-relaxed text-muted-foreground group-hover:text-foreground/90">
                          {item.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
              <span>env: omarchy · hyprland</span>
              <a href="#labs" className="text-accent-rose transition-colors hover:text-foreground">
                side domains →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
