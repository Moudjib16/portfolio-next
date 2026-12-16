"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import type { ProjectItem } from "@/data/types";

export default function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null);

  return (
    <section id="projects">
      <SectionHeader
        command="Glob"
        arg="projects/*"
        heading="/projects"
        subtitle="Click a project to inspect the details and system architecture."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onInspect={(item, el) => {
              setTriggerEl(el);
              setSelected(item);
            }}
          />
        ))}
      </div>

      <ProjectModal
        key={selected?.id ?? "closed"}
        project={selected}
        onClose={() => setSelected(null)}
        restoreFocusTo={triggerEl}
      />
    </section>
  );
}
