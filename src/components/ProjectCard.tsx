"use client";

import { useRef } from "react";
import { ExternalLink, Layers } from "lucide-react";
import ProjectIllustration from "@/components/ProjectIllustrations";
import type { ProjectModalTab } from "@/components/ProjectModal";
import type { ProjectItem } from "@/data/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { UI_COPY, useLocale } from "@/lib/i18n";

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  onInspect: (project: ProjectItem, triggerEl: HTMLElement | null, tab?: ProjectModalTab) => void;
}

export default function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const locale = useLocale();
  const copy = UI_COPY[locale];
  const cardRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const moveSpotRef = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        if (!spotRef.current) return;
        moveSpotRef.current = {
          x: gsap.quickTo(spotRef.current, "x", { duration: 0.32, ease: "power3.out" }),
          y: gsap.quickTo(spotRef.current, "y", { duration: 0.32, ease: "power3.out" }),
        };
      });
      return () => {
        moveSpotRef.current = null;
        mm.revert();
      };
    },
    { scope: cardRef },
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!moveSpotRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    moveSpotRef.current.x(event.clientX - rect.left - 160);
    moveSpotRef.current.y(event.clientY - rect.top - 160);
  };

  const verifiedReadout = project.details.metrics.join(" · ");

  return (
    <article
      ref={cardRef}
      id={`project-${project.id}`}
      onPointerMove={handlePointerMove}
      className="hypr-pane group relative flex w-full scroll-mt-16 flex-col overflow-hidden"
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-0 h-80 w-80 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--primary) 9%, transparent) 0%, transparent 70%)",
        }}
      />

      <button
        type="button"
        onClick={(event) => onInspect(project, event.currentTarget, "overview")}
        aria-label={`Inspect ${project.title}`}
        className="relative z-10 block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <div className="aspect-video overflow-hidden border-b border-border/80 bg-bg-deep">
          <ProjectIllustration
            kind={project.illustration}
            className="transition-transform duration-300 group-hover:scale-[1.015] motion-reduce:transform-none"
          />
        </div>
      </button>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
          <button
            type="button"
            onClick={(event) => onInspect(project, event.currentTarget, "overview")}
            className="text-left focus:outline-none focus-visible:underline"
          >
            {project.title}
          </button>
        </h3>

        <p className="mb-3 font-sans text-sm leading-relaxed text-card-foreground/85">
          {project.summary}
        </p>

        {verifiedReadout ? (
          <p className="mb-4 truncate rounded-[4px] border border-border/70 bg-bg-deep/65 px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground">
            <span className="mr-1.5 text-status-live" aria-hidden="true">
              ✓
            </span>
            <span title={verifiedReadout}>{verifiedReadout}</span>
          </p>
        ) : null}

        <ul className="mb-5 flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-[4px] border border-border/80 bg-secondary/80 px-2 py-0.5 font-mono text-[11px] text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3.5">
          <button
            type="button"
            onClick={(event) => onInspect(project, event.currentTarget, "overview")}
            className="rounded-[4px] border border-border bg-secondary px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {copy.inspectSpec}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {project.links.length > 0 ? (
              project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-[4px] border border-border px-2.5 py-1.5 font-mono text-xs text-card-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))
            ) : (
              <>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Internal infra
                </span>
                <button
                  type="button"
                  onClick={(event) => onInspect(project, event.currentTarget, "architecture")}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-primary/50 bg-primary/10 px-2.5 py-1.5 font-mono text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary/18"
                >
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  <span>{copy.architecture}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
