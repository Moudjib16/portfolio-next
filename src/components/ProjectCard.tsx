"use client";

import { useRef } from "react";
import { ExternalLink, Layers } from "lucide-react";
import ProjectIllustration from "@/components/ProjectIllustrations";
import type { ProjectModalTab } from "@/components/ProjectModal";
import type { ProjectItem } from "@/data/types";
import { gsap, useGSAP } from "@/lib/gsap";

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  onInspect: (project: ProjectItem, triggerEl: HTMLElement | null, tab?: ProjectModalTab) => void;
}

export default function ProjectCard({ project, compact = false, onInspect }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const moveSpotRef = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        if (!spotRef.current) return;
        moveSpotRef.current = {
          x: gsap.quickTo(spotRef.current, "x", { duration: 0.35, ease: "power3.out" }),
          y: gsap.quickTo(spotRef.current, "y", { duration: 0.35, ease: "power3.out" }),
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

  const primaryMetric = project.metric.trim().toLowerCase();
  const extraMetrics = project.details.metrics.filter(
    (entry) => entry.trim().toLowerCase() !== primaryMetric,
  );
  const verifiedReadout = extraMetrics.join(" · ");

  return (
    <article
      ref={cardRef}
      id={`project-${project.id}`}
      onPointerMove={handlePointerMove}
      className="group relative flex w-full scroll-mt-24 flex-col overflow-hidden rounded-xl border border-border/90 bg-card/80 backdrop-blur-md transition-colors duration-200 hover:border-primary/70"
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-0 h-80 w-80 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--primary) 10%, transparent) 0%, transparent 70%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[3px] bg-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-2.5 w-2.5 border-r-2 border-t-2 border-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      <button
        type="button"
        onClick={(event) => onInspect(project, event.currentTarget, "overview")}
        aria-label={`Inspect ${project.title}`}
        className="block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <div className="aspect-video overflow-hidden border-b border-border bg-[#191724]">
          <ProjectIllustration
            kind={project.illustration}
            className="transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div
          className={`mb-2.5 flex gap-2 ${
            compact
              ? "flex-col items-start"
              : "flex-wrap items-start justify-between"
          }`}
        >
          <h3 className="font-sans text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
            <button
              type="button"
              onClick={(event) => onInspect(project, event.currentTarget, "overview")}
              className="text-left focus:outline-none focus-visible:underline"
            >
              {project.title}
            </button>
          </h3>
          <span className="shrink-0 rounded-md border border-primary/35 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
            {project.metric}
          </span>
        </div>

        <p className="mb-3 font-sans text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        {verifiedReadout ? (
          <p className="mb-4 truncate rounded-md border border-border/70 bg-background/60 px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground">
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
              className="rounded border border-border bg-secondary/80 px-2 py-0.5 font-mono text-[11px] text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3.5">
          <button
            type="button"
            onClick={(event) => onInspect(project, event.currentTarget, "overview")}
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
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/70 hover:text-foreground"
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
                  className="inline-flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1.5 font-mono text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary/15"
                >
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  <span>Architecture</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
