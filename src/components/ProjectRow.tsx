"use client";

import { useId, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Project } from "@/data/types";
import { domainLabel } from "@/data/projects";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import NetworkPath from "./NetworkPath";

export default function ProjectRow({
  project,
  hidden,
  open,
  onToggle,
}: {
  project: Project;
  hidden: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const root = useRef<HTMLLIElement>(null);
  const figureRef = useRef<HTMLSpanElement>(null);
  const panelId = useId();
  const { figure } = project;
  const portrait = Boolean(project.image && project.image.height > project.image.width);

  // The figure counts up each time the row opens.
  useGSAP(
    () => {
      const el = figureRef.current;
      if (!open || !el || !figure?.count || !matchMedia(MOTION_OK).matches) return;
      const { to, decimals, suffix = "" } = figure.count;
      const value = { n: 0 };
      gsap.to(value, {
        n: to,
        duration: 1.3,
        ease: "expo.out",
        delay: 0.15,
        onUpdate: () => {
          el.textContent = `${value.n.toFixed(decimals)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = figure.value;
        },
      });
    },
    { scope: root, dependencies: [open] },
  );

  return (
    <li ref={root} data-row data-flip-id={project.slug} hidden={hidden} className="border-b border-rule">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          data-glow
          className="group grid w-full grid-cols-12 items-baseline gap-x-6 gap-y-2 px-0 py-6 text-left transition-colors duration-200 hover:bg-sheet md:px-4"
        >
          <span className="col-span-10 md:col-span-4">
            <span className="heading block text-[clamp(1.35rem,2vw,1.75rem)]">{project.name}</span>
            <span className="mt-2 flex flex-wrap gap-x-3 font-mono text-meta text-graphite">
              <span>{domainLabel[project.domain]}</span>
              <span>{project.status}</span>
            </span>
          </span>
          <span className="col-span-2 flex justify-end md:order-last md:col-span-1 print:hidden">
            <span
              className={`inline-flex size-8 items-center justify-center rounded-[2px] border border-ink transition-colors duration-200 ${
                open ? "bg-ink text-film" : "group-hover:bg-ink group-hover:text-film"
              }`}
            >
              <Plus
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-300 ease-[var(--ease-out-expo)] ${open ? "rotate-45" : ""}`}
              />
            </span>
          </span>
          <span className="col-span-12 text-small text-graphite md:col-span-5">{project.what}</span>
          <span className="col-span-12 md:col-span-2">
            {figure && !open && (
              <>
                <span className="num block font-mono text-small font-semibold">{figure.value}</span>
                <span className="block text-meta text-graphite">{figure.label}</span>
              </>
            )}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-label={`${project.name} details`}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] print:grid-rows-[1fr] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8 pb-10 pt-2 md:px-4">
            <div className="col-span-12 md:col-span-7">
              <p className="max-w-[60ch] text-lead">{project.angle}</p>
              {project.points.length > 0 && (
                <ul className="mt-5 max-w-[62ch] space-y-2.5">
                  {project.points.map((point) => (
                    <li key={point} className="grid grid-cols-[1.25rem_1fr] text-body">
                      <span aria-hidden="true" className="mt-[0.8em] h-px w-2.5 bg-ink" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
              {project.note && <p className="mt-4 max-w-[62ch] text-small text-graphite">{project.note}</p>}

              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
                {project.stack.map((tool) => (
                  <li key={tool} className="rounded-[2px] border border-rule px-2 py-0.5 font-mono text-meta">
                    {tool}
                  </li>
                ))}
              </ul>

              {project.links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-ink px-4 text-small font-medium transition-colors duration-200 hover:bg-ink hover:text-film"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                      <span className="sr-only">(opens {project.name} in a new tab)</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="col-span-12 md:col-span-5">
              {figure && (
                <p className="border-t border-ink pt-3">
                  <span ref={figureRef} className="display num block text-[clamp(2.75rem,5vw,4.5rem)]">
                    {figure.value}
                  </span>
                  <span className="mt-2 block font-mono text-meta text-graphite">{figure.label}</span>
                </p>
              )}
              {project.image && (
                <figure className="mt-6">
                  <div className="overflow-hidden border border-ink bg-sheet p-2">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(min-width: 1024px) 28vw, (min-width: 768px) 40vw, 92vw"
                      className={portrait ? "mx-auto max-h-[380px] w-auto" : "h-auto w-full"}
                    />
                  </div>
                  {project.image.credit && (
                    <figcaption className="mt-2 font-mono text-meta text-graphite">
                      {project.image.credit}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>

            {project.diagram === "network-path" && (
              <div className="col-span-12 -mt-4">
                <NetworkPath />
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
