"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { domainLabel } from "@/data/projects";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import NetworkPath from "./NetworkPath";

export default function FlagshipCard({
  project,
  hidden,
}: {
  project: Project;
  hidden: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLSpanElement>(null);
  const { figure } = project;
  const portrait = Boolean(project.image && project.image.height > project.image.width);

  useGSAP(
    () => {
      const el = figureRef.current;
      if (!el || !figure?.count || !matchMedia(MOTION_OK).matches) return;
      const { to, decimals, suffix = "" } = figure.count;
      const value = { n: 0 };
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(value, {
            n: to,
            duration: 1.2,
            ease: "expo.out",
            onUpdate: () => {
              el.textContent = `${value.n.toFixed(decimals)}${suffix}`;
            },
            onComplete: () => {
              el.textContent = figure.value;
            },
          });
        },
      });
    },
    { scope: root },
  );

  return (
    <article
      ref={root}
      data-flagship
      hidden={hidden}
      data-glow
      className="border border-ink bg-sheet"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-5 py-3 md:px-7">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-meta">
          <span className="tape rounded-[2px] px-2 py-0.5 font-semibold">{domainLabel[project.domain]}</span>
          <span className="text-graphite">{project.status}</span>
        </div>
        {project.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border border-ink bg-film px-3 font-mono text-meta font-medium transition-colors duration-200 hover:bg-ink hover:text-film"
              >
                {link.label}
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
                <span className="sr-only">(opens {project.name} in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-12 gap-x-6 gap-y-8 p-5 md:p-7">
        <div className="col-span-12 lg:col-span-7">
          <h3 className="heading text-[clamp(1.5rem,2.5vw,2.1rem)]">{project.name}</h3>
          <p className="mt-3 max-w-[58ch] text-lead">{project.what}</p>
          <p className="mt-4 max-w-[62ch] text-body text-graphite">{project.angle}</p>

          {project.points.length > 0 && (
            <ul className="mt-5 max-w-[62ch] space-y-2">
              {project.points.map((point) => (
                <li key={point} className="grid grid-cols-[1.25rem_1fr] text-small md:text-body">
                  <span aria-hidden="true" className="mt-[0.8em] h-px w-2.5 bg-ink" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          {project.note && <p className="mt-4 max-w-[62ch] text-small text-graphite">{project.note}</p>}

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
            {project.stack.map((tool) => (
              <li key={tool} className="rounded-[2px] border border-rule bg-film px-2 py-0.5 font-mono text-meta">
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 flex flex-col justify-between gap-6 lg:col-span-5">
          {figure && (
            <div className="border-t-2 border-ink pt-3">
              <span ref={figureRef} className="display num block text-[clamp(2.5rem,4.5vw,4rem)]">
                {figure.value}
              </span>
              <span className="mt-1.5 block font-mono text-meta text-graphite">{figure.label}</span>
            </div>
          )}

          {project.image && (
            <figure>
              <div className="overflow-hidden border border-ink bg-film p-2">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  className={portrait ? "mx-auto max-h-[340px] w-auto" : "h-auto w-full"}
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
          <div className="col-span-12 border-t border-rule pt-2">
            <NetworkPath />
          </div>
        )}
      </div>
    </article>
  );
}
