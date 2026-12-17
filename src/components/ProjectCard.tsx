"use client";

import { ExternalLink } from "lucide-react";
import ProjectIllustration from "@/components/ProjectIllustrations";
import type { ProjectItem } from "@/data/types";

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem, triggerEl: HTMLElement | null) => void;
}

export default function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article
      onClick={(event) => onInspect(project, event.currentTarget)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-primary/50"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[3px] bg-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-2.5 w-2.5 border-r-2 border-t-2 border-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      <div className="aspect-video overflow-hidden border-b border-border bg-[#0B0F14]">
        <ProjectIllustration
          kind={project.illustration}
          className="transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2.5 flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-md border border-primary/35 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
            {project.metric}
          </span>
        </div>

        <p className="mb-4 font-sans text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <ul className="mb-5 flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-border bg-secondary/80 px-2 py-0.5 font-mono text-[11px] text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3.5">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onInspect(project, event.currentTarget);
            }}
            className="rounded-md border border-border bg-secondary px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
          >
            Inspect Spec
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {project.links.length > 0 ? (
              project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/70 hover:text-foreground"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))
            ) : project.repoNote ? (
              <span className="font-mono text-[11px] text-muted-foreground">{project.repoNote}</span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
