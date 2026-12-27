"use client";

import { useRef } from "react";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import ProjectIllustration from "@/components/ProjectIllustrations";
import type { ProjectModalTab } from "@/components/ProjectModal";
import type { ProjectItem } from "@/data/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { UI_COPY, useLocale } from "@/lib/i18n";

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  onInspect: (
    project: ProjectItem,
    triggerEl: HTMLElement | null,
    tab?: ProjectModalTab,
    originRect?: DOMRect | null,
  ) => void;
}

export default function ProjectCard({ project, compact = false, onInspect }: ProjectCardProps) {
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
          x: gsap.quickTo(spotRef.current, "x", { duration: 0.3, ease: "power3.out" }),
          y: gsap.quickTo(spotRef.current, "y", { duration: 0.3, ease: "power3.out" }),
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

  const openModal = (triggerEl: HTMLElement | null, tab: ProjectModalTab = "overview") => {
    const rect = cardRef.current?.getBoundingClientRect() ?? null;
    onInspect(project, triggerEl, tab, rect);
  };

  const verifiedReadout = project.details.metrics.slice(0, 2).join(" · ");

  return (
    <article
      ref={cardRef}
      id={`project-${project.id}`}
      onPointerMove={handlePointerMove}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a, button")) return;
        openModal(cardRef.current, "overview");
      }}
      className={`hypr-pane group relative flex w-full cursor-pointer scroll-mt-16 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${
        compact ? "flex-col" : "flex-col lg:grid lg:grid-cols-[205px_1fr]"
      }`}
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

      <button
        type="button"
        onClick={(event) => openModal(event.currentTarget, "overview")}
        aria-label={`Inspect ${project.title}`}
        className={`relative z-10 block shrink-0 cursor-pointer overflow-hidden bg-bg-deep text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
          compact
            ? "h-24 w-full border-b border-border/80 sm:h-20"
            : "aspect-video w-full border-b border-border/80 lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r"
        }`}
      >
        <ProjectIllustration
          kind={project.illustration}
          className="transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </button>

      <div className={`relative z-10 flex min-w-0 flex-1 flex-col ${compact ? "p-3" : "p-4"}`}>
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="min-w-0 font-sans text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-[15px]">
            <button
              type="button"
              onClick={(event) => openModal(event.currentTarget, "overview")}
              className="text-left focus:outline-none focus-visible:underline"
            >
              {project.title}
            </button>
          </h3>
          <ArrowUpRight
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>

        <p
          className={`font-sans text-xs leading-snug text-card-foreground/85 ${
            compact ? "mb-2 line-clamp-2" : "mb-2.5 line-clamp-2 leading-relaxed"
          }`}
        >
          {project.summary}
        </p>

        {!compact && verifiedReadout ? (
          <p className="mb-2.5 truncate rounded-[4px] border border-border/70 bg-bg-deep/60 px-2 py-1 font-mono text-[10.5px] text-muted-foreground">
            <span className="mr-1.5 text-status-live" aria-hidden="true">
              ✓
            </span>
            <span title={verifiedReadout}>{verifiedReadout}</span>
          </p>
        ) : null}

        <ul className={`${compact ? "mb-2" : "mb-3"} flex flex-wrap gap-1`} aria-label={`${project.title} stack`}>
          {project.stack.slice(0, compact ? 4 : 5).map((tech) => (
            <li
              key={tech}
              className="rounded-[4px] border border-border/80 bg-secondary/80 px-1.5 py-0.5 font-mono text-[10px] text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className={`mt-auto flex flex-wrap items-center justify-between gap-1.5 border-t border-border/60 ${compact ? "pt-2" : "pt-2.5"}`}>
          <button
            type="button"
            onClick={(event) => openModal(event.currentTarget, "overview")}
            className="rounded-[4px] border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {copy.inspectSpec}
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {project.links.length > 0 ? (
              project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-[4px] border border-border px-2 py-1 font-mono text-[11px] text-card-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
              ))
            ) : (
              <button
                type="button"
                onClick={(event) => openModal(event.currentTarget, "architecture")}
                className="inline-flex items-center gap-1 rounded-[4px] border border-primary/50 bg-primary/10 px-2 py-1 font-mono text-[11px] font-medium text-primary transition-colors hover:border-primary hover:bg-primary/18"
              >
                <Layers className="h-2.5 w-2.5" aria-hidden="true" />
                <span>{copy.architecture}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
