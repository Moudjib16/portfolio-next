"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal, { type ProjectModalTab } from "@/components/ProjectModal";
import SectionHeader from "@/components/SectionHeader";
import { alsoOnGithub, labs } from "@/data/labs";
import type { ProjectItem } from "@/data/types";

export default function LabsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<ProjectModalTab>("overview");
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null);

  return (
    <section id="labs">
      <SectionHeader
        index="04"
        eyebrow="LABS & RESEARCH"
        heading="Labs & Research"
        subtitle="Security write-ups, offline-first mobile architecture, and multi-tenant systems."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab) => (
          <ProjectCard
            key={lab.id}
            project={lab}
            compact
            onInspect={(item, el, tab = "overview") => {
              setTriggerEl(el);
              setModalTab(tab);
              setSelected(item);
            }}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border bg-card/70 px-4 py-3 text-xs text-muted-foreground">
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
