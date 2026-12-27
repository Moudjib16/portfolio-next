"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, X } from "lucide-react";
import ProjectIllustration from "@/components/ProjectIllustrations";
import type { ProjectItem } from "@/data/types";
import { gsap, HYPR_EASE, HYPR_WORKSPACE, useGSAP } from "@/lib/gsap";

export type ProjectModalTab = "overview" | "architecture";

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab?: ProjectModalTab;
  originRect?: DOMRect | null;
  onClose: () => void;
  restoreFocusTo: HTMLElement | null;
}

const TABS: { id: ProjectModalTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture & Verification" },
];

interface ProjectModalContentProps {
  project: ProjectItem;
  initialTab: ProjectModalTab;
  originRect?: DOMRect | null;
  onClose: () => void;
  restoreFocusTo: HTMLElement | null;
}

function ProjectModalContent({
  project,
  initialTab,
  originRect,
  onClose,
  restoreFocusTo,
}: ProjectModalContentProps) {
  const [activeTab, setActiveTab] = useState<ProjectModalTab>(initialTab);
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const firstTabRenderRef = useRef(true);
  const closingRef = useRef(false);

  const getOriginOffset = useCallback(() => {
    if (!originRect || typeof window === "undefined") {
      return { x: 0, y: 18 };
    }
    const cx = originRect.left + originRect.width / 2;
    const cy = originRect.top + originRect.height / 2;
    return {
      x: Math.round((cx - window.innerWidth / 2) * 0.42),
      y: Math.round((cy - window.innerHeight / 2) * 0.42),
    };
  }, [originRect]);

  const animateClose = useCallback(() => {
    if (closingRef.current) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !dialogRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    const { x, y } = getOriginOffset();
    closingRef.current = true;
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.16,
      ease: HYPR_EASE,
    });
    gsap.to(dialogRef.current, {
      x,
      y,
      scale: 0.56,
      opacity: 0,
      duration: 0.18,
      ease: HYPR_EASE,
      transformOrigin: "center center",
      onComplete: onClose,
    });
  }, [getOriginOffset, onClose]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (backdropRef.current) {
          gsap.fromTo(
            backdropRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.24, ease: HYPR_EASE },
          );
        }
        if (dialogRef.current) {
          const { x, y } = getOriginOffset();
          gsap.fromTo(
            dialogRef.current,
            {
              x,
              y,
              scale: 0.46,
              opacity: 0,
              transformOrigin: "center center",
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.44,
              ease: "back.out(1.24)",
              clearProps: "transform,opacity",
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: backdropRef },
  );

  // Smooth workspace-slide transition when switching modal tabs
  useGSAP(
    () => {
      if (firstTabRenderRef.current) {
        firstTabRenderRef.current = false;
        return;
      }
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!panelRef.current) return;
        const fromX = activeTab === "architecture" ? 18 : -18;
        gsap.fromTo(
          panelRef.current,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: HYPR_WORKSPACE * 0.85,
            ease: HYPR_EASE,
            clearProps: "transform,opacity",
          },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [activeTab], scope: dialogRef },
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        animateClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusTo?.focus();
    };
  }, [animateClose, restoreFocusTo]);

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-deep/78 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          animateClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-active="true"
        className="hypr-pane-static flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden will-change-transform"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/80 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-primary" aria-hidden="true" />
              <span className="text-primary">SPEC</span>
              <span aria-hidden="true">{"//"}</span>
              <span>{project.id}</span>
            </p>
            <h3
              id="project-modal-title"
              className="font-sans text-lg font-bold tracking-tight text-foreground sm:text-xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={animateClose}
            aria-label="Close project specification"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] border border-border bg-secondary/80 px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            <span>esc</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Project specification views"
          className="flex items-center gap-2 border-b border-border/80 bg-bg-deep/65 px-5 py-2.5 sm:px-6"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-[4px] px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <div ref={panelRef}>
            {activeTab === "overview" ? (
              <div
                id="panel-overview"
                role="tabpanel"
                aria-labelledby="tab-overview"
                className="space-y-6"
              >
                <p className="font-sans text-sm leading-relaxed text-card-foreground/85">
                  {project.summary}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {project.details.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="rounded-[4px] border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-medium text-primary"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>

                <div className="aspect-video overflow-hidden rounded-[6px] border border-border bg-bg-deep">
                  <ProjectIllustration kind={project.illustration} />
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                    01 // Problem Context
                  </h4>
                  <p className="font-sans text-sm leading-relaxed text-card-foreground/85">
                    {project.details.problem}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                    02 // Core Capabilities
                  </h4>
                  <ul className="space-y-2 border-l border-border pl-4 font-sans text-sm leading-relaxed text-card-foreground/85">
                    {project.details.whatItDoes.map((item) => (
                      <li key={item} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-4 top-0 font-mono text-xs font-semibold text-primary"
                        >
                          &gt;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                    03 // Technical Stack
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {project.details.techGroups.map((group) => (
                      <div
                        key={group.group}
                        className="rounded-[6px] border border-border bg-bg-deep/65 p-3"
                      >
                        <p className="mb-2 font-mono text-[11px] font-semibold text-foreground">
                          {group.group}
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="rounded-[4px] border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-card-foreground"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div
                id="panel-architecture"
                role="tabpanel"
                aria-labelledby="tab-architecture"
                className="space-y-6"
              >
                <div className="rounded-[6px] border border-border bg-bg-deep p-4 sm:p-5">
                  <p className="mb-4 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                    DATA &amp; CONTROL FLOW ({project.architecture.stages.length} STAGES)
                  </p>

                  <ol className="grid gap-3 sm:grid-cols-2">
                    {project.architecture.stages.map((stage, idx) => {
                      const stageNumber = String(idx + 1).padStart(2, "0");
                      const stageTitle = stage.stage.replace(/^\d+\s*[·.-]\s*/, "");
                      const isLastOdd =
                        idx === project.architecture.stages.length - 1 &&
                        project.architecture.stages.length % 2 === 1;
                      return (
                        <li
                          key={stage.stage}
                          className={`rounded-[6px] border border-dashed border-border bg-card/85 p-3.5 ${
                            isLastOdd ? "sm:col-span-2" : ""
                          }`}
                        >
                          <div className="mb-2.5 flex items-center gap-2">
                            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-[4px] border border-primary/40 bg-primary/10 px-1.5 font-mono text-[10px] font-semibold text-primary">
                              {stageNumber}
                            </span>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                              {stageTitle}
                            </p>
                          </div>
                          <div
                            className={`grid gap-2 ${
                              isLastOdd && stage.nodes.length > 1 ? "sm:grid-cols-2" : ""
                            }`}
                          >
                            {stage.nodes.map((node) => (
                              <div
                                key={node.title}
                                className={`rounded-[4px] border px-3 py-2 ${
                                  node.accent
                                    ? "border-primary/70 bg-primary/10"
                                    : "border-border bg-secondary/70"
                                }`}
                              >
                                <p className="font-mono text-xs font-semibold text-foreground">
                                  {node.title}
                                </p>
                                <p className="mt-0.5 font-sans text-xs leading-snug text-muted-foreground">
                                  {node.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                    01 // Execution Walkthrough
                  </h4>
                  <ul className="space-y-2 border-l border-border pl-4 font-sans text-sm leading-relaxed text-card-foreground/85">
                    {project.architecture.walkthrough.map((step) => (
                      <li key={step} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-4 top-0 font-mono text-xs font-semibold text-primary"
                        >
                          &gt;
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-status-live uppercase">
                    02 // Verification &amp; Results
                  </h4>
                  <ul className="space-y-2 border-l border-status-live/40 pl-4 font-sans text-sm leading-relaxed text-card-foreground/85">
                    {project.details.verification.map((item) => (
                      <li key={item} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-4 top-0 font-mono text-xs font-semibold text-status-live"
                        >
                          +
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                    03 // Key Design Decisions
                  </h4>
                  <ul className="space-y-2 border-l border-border pl-4 font-sans text-sm leading-relaxed text-card-foreground/85">
                    {project.architecture.decisions.map((decision) => (
                      <li key={decision} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-4 top-0 font-mono text-xs font-semibold text-primary"
                        >
                          &gt;
                        </span>
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 bg-bg-deep/70 px-5 py-3 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-status-live" aria-hidden="true" />
            {project.repoNote ? <span>{project.repoNote}</span> : <span>Verified implementation</span>}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-border bg-card px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectModal({
  project,
  initialTab = "overview",
  originRect = null,
  onClose,
  restoreFocusTo,
}: ProjectModalProps) {
  if (!project || typeof document === "undefined") return null;

  return createPortal(
    <ProjectModalContent
      key={`${project.id}-${initialTab}`}
      project={project}
      initialTab={initialTab}
      originRect={originRect}
      onClose={onClose}
      restoreFocusTo={restoreFocusTo}
    />,
    document.body,
  );
}
