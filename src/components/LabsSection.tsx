"use client";

import { useMemo, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal, { type ProjectModalTab } from "@/components/ProjectModal";
import SectionHeader from "@/components/SectionHeader";
import { alsoOnGithub, labs } from "@/data/labs";
import type { ProjectItem } from "@/data/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { UI_COPY, useLocale } from "@/lib/i18n";
import { isHorizontalDesktopActive } from "@/lib/scroll";

const SIDE_TRACKS = ["All", "Full-Stack & Mobile", "ML & CTF"] as const;
type SideTrack = (typeof SIDE_TRACKS)[number];

const LAB_TRACKS: Record<string, SideTrack> = {
  "hospital-portal": "Full-Stack & Mobile",
  "sahl-android": "Full-Stack & Mobile",
  supportpilot: "Full-Stack & Mobile",
  "packet-router-rl": "ML & CTF",
  "ctf-writeups": "ML & CTF",
};

export default function LabsSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale];

  const [activeTrack, setActiveTrack] = useState<SideTrack>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ProjectModalTab>("overview");
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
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
          scale: 0.84,
          opacity: 0,
          duration: 0.3,
          stagger: 0.03,
          ease: "back.out(1.15)",
          transformOrigin: "center center",
          overwrite: true,
          clearProps: "transform,opacity",
        });
      });

      if (!isHorizontalDesktopActive()) {
        ScrollTrigger.refresh();
      }
      return () => mm.revert();
    },
    { dependencies: [activeTrack], scope: gridRef },
  );

  return (
    <section id="labs" className="scroll-mt-16">
      <SectionHeader
        index="04"
        eyebrow={copy.sections.labs.eyebrow}
        heading={copy.sections.labs.heading}
        subtitle={copy.sections.labs.subtitle}
      />

      <div
        role="group"
        aria-label="Filter side-domain projects"
        className="mb-4 flex flex-wrap items-center gap-1.5"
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
              className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-1 font-mono text-xs transition-colors ${
                isActive
                  ? "border-accent-rose bg-accent-rose/12 text-accent-rose"
                  : "border-border bg-card/85 text-muted-foreground hover:border-primary/60 hover:text-foreground"
              }`}
            >
              <span>{track}</span>
              <span
                className={`rounded-[3px] px-1.5 py-0.5 text-[10px] ${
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

      <div ref={gridRef} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLabs.map((lab) => (
          <div key={lab.id} className="lab-tile hypr-reveal flex">
            <ProjectCard
              project={lab}
              compact
              onInspect={(item, el, tab = "overview", rect = null) => {
                setTriggerEl(el);
                setModalTab(tab);
                setOriginRect(rect);
                setSelected(item);
              }}
            />
          </div>
        ))}

        {/* 6th symmetrical Hyprland tile in the 3x2 grid: Also on GitHub */}
        <div className="lab-tile hypr-pane hypr-reveal flex flex-col justify-between p-4">
          <div>
            <p className="mb-3 flex items-center justify-between border-b border-border/60 pb-2 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
              <span>{copy.alsoOnGithub}</span>
              <span className="text-[10px] font-normal text-muted-foreground">
                +{alsoOnGithub.length} repos
              </span>
            </p>
            <ul className="divide-y divide-border/50">
              {alsoOnGithub.map((item) => (
                <li key={item.name} className="py-2 first:pt-0 last:pb-0">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-2 text-xs transition-colors hover:text-primary"
                  >
                    <span className="font-sans font-medium text-foreground group-hover:text-primary">
                      {item.name}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted-foreground">
                      {item.detail ? <span>{item.detail}</span> : null}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 border-t border-border/50 pt-2 font-mono text-[10px] text-muted-foreground">
            github.com/Moudjib16
          </p>
        </div>
      </div>

      <ProjectModal
        project={selected}
        initialTab={modalTab}
        originRect={originRect}
        onClose={() => setSelected(null)}
        restoreFocusTo={triggerEl}
      />
    </section>
  );
}
