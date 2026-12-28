"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal, { type ProjectModalTab } from "@/components/ProjectModal";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import type { ProjectItem } from "@/data/types";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { UI_COPY, useLocale } from "@/lib/i18n";
import { isHorizontalDesktopActive } from "@/lib/scroll";

const TRACKS = ["All", "Security", "Cloud & Network", "Systems & Go"] as const;
type DomainTrack = (typeof TRACKS)[number];

const PROJECT_TRACKS: Record<string, DomainTrack[]> = {
  "university-utm": ["Security", "Cloud & Network"],
  "raft-kv-k8s": ["Systems & Go", "Cloud & Network", "Security"],
  "gcp-posture-scanner": ["Security", "Cloud & Network", "Systems & Go"],
  "netflow-ids-xai": ["Security", "Cloud & Network"],
  "bittorrent-go": ["Systems & Go", "Cloud & Network"],
};

export default function ProjectsSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale].sections.projects;
  const [activeTrack, setActiveTrack] = useState<DomainTrack>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ProjectModalTab>("overview");
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const handleFilterEvent = (event: Event) => {
      const custom = event as CustomEvent<{ track?: string }>;
      const requested = custom.detail?.track;
      if (requested && (TRACKS as readonly string[]).includes(requested)) {
        setActiveTrack(requested as DomainTrack);
      }
    };

    window.addEventListener("portfolio:filter-projects", handleFilterEvent);
    return () => window.removeEventListener("portfolio:filter-projects", handleFilterEvent);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeTrack === "All") return projects;
    return projects.filter((project) => PROJECT_TRACKS[project.id]?.includes(activeTrack));
  }, [activeTrack]);

  // Hyprland workspace slide + popin re-tile when switching engineering tracks
  useGSAP(
    () => {
      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".project-tile", {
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

  const countForTrack = (track: DomainTrack) => {
    if (track === "All") return projects.length;
    return projects.filter((project) => PROJECT_TRACKS[project.id]?.includes(track)).length;
  };

  return (
    <section id="projects" className="scroll-mt-16">
      <SectionHeader
        index="03"
        eyebrow={copy.eyebrow}
        heading={copy.heading}
        subtitle={copy.subtitle}
      />

      <div
        role="group"
        aria-label="Filter projects by engineering domain"
        className="mb-5 flex flex-wrap items-center gap-1.5"
      >
        {TRACKS.map((track) => {
          const isActive = activeTrack === track;
          return (
            <button
              key={track}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTrack(track)}
              className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-1.5 font-mono text-xs transition-colors ${
                isActive
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-card/85 text-muted-foreground hover:border-primary/60 hover:text-foreground"
              }`}
            >
              <span>{track}</span>
              <span
                className={`rounded-[3px] px-1.5 py-0.5 text-[10px] ${
                  isActive
                    ? "bg-primary/20 text-primary"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {countForTrack(track)}
              </span>
            </button>
          );
        })}
      </div>

      <div ref={gridRef} className="grid gap-3 sm:grid-cols-2">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-tile hypr-reveal flex">
            <ProjectCard
              project={project}
              onInspect={(item, el, tab = "overview", rect = null) => {
                setTriggerEl(el);
                setModalTab(tab);
                setOriginRect(rect);
                setSelected(item);
              }}
            />
          </div>
        ))}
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
