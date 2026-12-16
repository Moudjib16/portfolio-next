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
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/60"
    >
      <div className="aspect-video overflow-hidden border-b border-border bg-[#11110F]">
        <ProjectIllustration
          kind={project.illustration}
          className="transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground sm:text-base">{project.title}</h3>
          <span className="shrink-0 rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
            {project.metric}
          </span>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-muted-foreground">{project.summary}</p>

        <ul className="mb-5 flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-border bg-secondary/70 px-2 py-0.5 text-[11px] text-foreground"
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
            className="rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
          >
            Details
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
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/70 hover:text-foreground"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))
            ) : project.repoNote ? (
              <span className="text-[11px] text-muted-foreground">{project.repoNote}</span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
