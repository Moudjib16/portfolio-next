"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal, { type ProjectModalTab } from "@/components/ProjectModal";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import type { ProjectItem } from "@/data/types";
import { gsap, HYPR_EASE, HYPR_FAST, ScrollTrigger, useGSAP } from "@/lib/gsap";

const TRACKS = ["All", "Security", "Cloud & Network", "Systems & Go"] as const;
type DomainTrack = (typeof TRACKS)[number];

const PROJECT_TRACKS: Record<string, DomainTrack[]> = {
  "university-utm": ["Security", "Cloud & Network"],
  "gcp-posture-scanner": ["Security", "Cloud & Network", "Systems & Go"],
  "netflow-ids-xai": ["Security", "Cloud & Network"],
  "bittorrent-go": ["Systems & Go", "Cloud & Network"],
  "packet-router-rl": ["Security"],
  "hospital-portal": ["Security", "Cloud & Network", "Systems & Go"],
};

export default function ProjectsSection() {
  const [activeTrack, setActiveTrack] = useState<DomainTrack>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ProjectModalTab>("overview");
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

  // Hyprland re-tile entrance when switching engineering tracks
  useGSAP(
    () => {
      if (!hasMountedRef.current) {
        hasMountedRef.current = true;
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".project-tile", {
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

  const countForTrack = (track: DomainTrack) => {
    if (track === "All") return projects.length;
    return projects.filter((project) => PROJECT_TRACKS[project.id]?.includes(track)).length;
  };

  return (
    <section id="projects">
      <SectionHeader
        index="03"
        eyebrow="SYSTEMS & SECURITY"
        heading="Systems & Security"
        subtitle="Filter by engineering track or inspect any project for architecture, verification, and design decisions."
      />

      <div
        role="group"
        aria-label="Filter projects by engineering domain"
        className="mb-6 flex flex-wrap items-center gap-2"
      >
        {TRACKS.map((track) => {
          const isActive = activeTrack === track;
          return (
            <button
              key={track}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTrack(track)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
                isActive
                  ? "border-primary bg-primary/15 text-primary shadow-sm"
                  : "border-border bg-card/80 text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              <span>{track}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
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

      <div ref={gridRef} className="grid gap-6 sm:grid-cols-2">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-tile hypr-reveal flex">
            <ProjectCard
              project={project}
              onInspect={(item, el, tab = "overview") => {
                setTriggerEl(el);
                setModalTab(tab);
                setSelected(item);
              }}
            />
          </div>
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
