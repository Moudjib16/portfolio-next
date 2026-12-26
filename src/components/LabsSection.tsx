"use client";

import { useMemo, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal, { type ProjectModalTab } from "@/components/ProjectModal";
import SectionHeader from "@/components/SectionHeader";
import { alsoOnGithub, labs } from "@/data/labs";
import type { ProjectItem } from "@/data/types";
import { gsap, HYPR_EASE, HYPR_FAST, ScrollTrigger, useGSAP } from "@/lib/gsap";

const SIDE_TRACKS = ["All", "Full-Stack & Mobile", "ML & CTF"] as const;
type SideTrack = (typeof SIDE_TRACKS)[number];

const LAB_TRACKS: Record<string, SideTrack> = {
  "hospital-portal": "Full-Stack & Mobile",
  "sahl-android": "Full-Stack & Mobile",
  supportpilot: "Full-Stack & Mobile",
  "packet-router-rl": "ML & CTF",
  "ctf-writeups": "ML & CTF",
};

const SIDE_DOMAIN_PANES = [
  {
    domain: "Full-Stack & Mobile Shipping",
    items: [
      {
        name: "Operative Report Portal",
        note: "Active hospital intranet · Next.js 16, Prisma 7, RBAC",
        labId: "hospital-portal",
      },
      {
        name: "Sahl Android",
        note: "10 Gradle modules · 332 unit tests · zero-INTERNET F-Droid",
        labId: "sahl-android",
      },
      {
        name: "SupportPilot",
        note: "Multi-tenant RAG SaaS · org-scoped Qdrant · 161 Vitest tests",
        labId: "supportpilot",
      },
    ],
  },
  {
    domain: "Applied ML & Security Research",
    items: [
      {
        name: "Packet Router RL",
        note: "MaskablePPO · 95.8% win rate · 98.5% DDoS blocked",
        labId: "packet-router-rl",
      },
      {
        name: "Chest X-ray Classifier",
        note: "ResNet18 + Grad-CAM · leak-free pHash split · 0.968 ROC-AUC",
        href: "https://github.com/Moudjib16/chest-xray-pneumonia-cv",
      },
      {
        name: "Heart Disease Prediction",
        note: "XGBoost + SHAP + MLflow + Docker · 0.907 ROC-AUC",
        href: "https://github.com/Moudjib16/Heart-Disease-Prediction",
      },
    ],
  },
] as const;

export default function LabsSection() {
  const [activeTrack, setActiveTrack] = useState<SideTrack>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ProjectModalTab>("overview");
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  const filteredLabs = useMemo(() => {
    if (activeTrack === "All") return labs;
    return labs.filter((lab) => LAB_TRACKS[lab.id] === activeTrack);
  }, [activeTrack]);

  useGSAP(
    () => {
      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".lab-tile", {
          y: 12,
          scale: 0.985,
          opacity: 0,
          duration: HYPR_FAST + 0.06,
          stagger: 0.05,
          ease: HYPR_EASE,
          overwrite: true,
          clearProps: "transform,opacity",
        });
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { dependencies: [activeTrack], scope: gridRef },
  );

  const openLabById = (id: string, el: HTMLElement | null) => {
    const match = labs.find((item) => item.id === id);
    if (!match) return;
    setTriggerEl(el);
    setModalTab("overview");
    setSelected(match);
  };

  return (
    <section id="labs">
      <SectionHeader
        index="04"
        eyebrow="SIDE DOMAINS & LABS"
        heading="Side Domains & Labs"
        subtitle="Secondary tracks beyond security and infrastructure: production full-stack & mobile shipping, applied ML/RL, and CTF write-ups."
      />

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {SIDE_DOMAIN_PANES.map((pane) => (
          <div
            key={pane.domain}
            className="hypr-reveal rounded-lg border border-border bg-card/85 p-5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2.5">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-accent-rose uppercase">
                {pane.domain}
              </h3>
              <span className="font-mono text-[10px] text-muted-foreground">
                SIDE TRACK
              </span>
            </div>
            <ul className="divide-y divide-border/60">
              {pane.items.map((item) => (
                <li key={item.name} className="py-2.5 first:pt-0.5 last:pb-0.5">
                  {"labId" in item ? (
                    <button
                      type="button"
                      onClick={(event) => openLabById(item.labId, event.currentTarget)}
                      className="group flex w-full items-baseline justify-between gap-3 text-left"
                    >
                      <span className="font-sans text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                        {item.name}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground group-hover:text-primary">
                        inspect →
                      </span>
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-3"
                    >
                      <span className="font-sans text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                        {item.name}
                      </span>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        role="group"
        aria-label="Filter side-domain projects"
        className="mb-5 flex flex-wrap items-center gap-2"
      >
        {SIDE_TRACKS.map((track) => {
          const isActive = activeTrack === track;
          const count =
            track === "All"
              ? labs.length
              : labs.filter((lab) => LAB_TRACKS[lab.id] === track).length;
          return (
            <button
              key={track}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTrack(track)}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                isActive
                  ? "border-accent-rose/70 bg-accent-rose/10 text-accent-rose"
                  : "border-border bg-card/80 text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <span>{track}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  isActive
                    ? "bg-accent-rose/20 text-accent-rose"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLabs.map((lab) => (
          <div key={lab.id} className="lab-tile hypr-reveal flex">
            <ProjectCard
              project={lab}
              compact
              onInspect={(item, el, tab = "overview") => {
                setTriggerEl(el);
                setModalTab(tab);
                setSelected(item);
              }}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-border bg-card/70 px-4 py-3 text-xs text-muted-foreground">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
          Also on GitHub
        </span>
        {alsoOnGithub.map((item, idx) => (
          <span key={item.name} className="inline-flex items-center gap-4">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-sans text-muted-foreground transition-colors hover:text-primary"
            >
              <span>{item.name}</span>
              {item.detail ? (
                <span className="font-mono text-[11px] text-muted-foreground/80">
                  ({item.detail})
                </span>
              ) : null}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            {idx < alsoOnGithub.length - 1 ? (
              <span className="text-border" aria-hidden="true">
                ·
              </span>
            ) : null}
          </span>
        ))}
      </div>

      <ProjectModal
        project={selected}
        initialTab={modalTab}
        onClose={() => setSelected(null)}
        restoreFocusTo={triggerEl}
      />
    </section>
  );
}
