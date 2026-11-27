"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { alsoBuilt, domainLabel, projects } from "@/data/projects";
import type { Domain } from "@/data/types";
import { Flip, gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import ProjectRow from "./ProjectRow";

type Filter = "all" | Domain;

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "all" },
  { key: "security", label: domainLabel.security },
  { key: "web", label: domainLabel.web },
  { key: "ml", label: domainLabel.ml },
];

const count = (key: Filter) =>
  key === "all" ? projects.length : projects.filter((p) => p.domain === key).length;

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const revealTriggers = useRef<ScrollTrigger[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  // Rows rise in once as the list scrolls into view.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root.current);
        gsap.set(rows, { autoAlpha: 0, y: 28 });
        revealTriggers.current = ScrollTrigger.batch(rows, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, overwrite: true }),
        });
      });
    },
    { scope: root },
  );

  // Filtering re-flows the rows from where they were.
  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      Flip.from(state, {
        targets: gsap.utils.toArray<HTMLElement>("[data-row]", root.current),
        duration: 0.6,
        ease: "expo.out",
        absolute: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.25 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { scope: root, dependencies: [filter] },
  );

  const choose = (key: Filter) => {
    if (key === filter) return;
    const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root.current);
    // Anything not revealed yet is shown now, so a filtered row never stays hidden.
    revealTriggers.current.forEach((t) => t.kill());
    revealTriggers.current = [];
    gsap.set(rows, { autoAlpha: 1, y: 0 });
    if (matchMedia(MOTION_OK).matches) flipState.current = Flip.getState(rows);
    setFilter(key);
  };

  const shown = count(filter);

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="border-t border-ink">
      <div className="wrap grid grid-cols-12 gap-x-6 py-16 md:py-24">
        <div className="col-span-12 lg:col-span-3">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <h2 id="work-title" className="heading text-[clamp(2.25rem,4.4vw,3.75rem)]">
              selected work
            </h2>
            <p className="mt-5 max-w-[42ch] text-small text-graphite">
              Security and networks first. Model scores come from held-out test sets, and every repo is
              linked.
            </p>

            <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
              {filters.map((f) => {
                const on = filter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(f.key)}
                    className={`inline-flex min-h-11 items-center gap-2.5 rounded-[2px] border px-3 text-small transition-colors duration-200 ${
                      on ? "tape border-transparent font-medium" : "border-rule hover:border-ink"
                    }`}
                  >
                    {f.label}
                    <span className={`num font-mono text-meta ${on ? "text-tape-ink/75" : "text-graphite"}`}>
                      {count(f.key)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="sr-only" aria-live="polite">
              Showing {shown} of {projects.length} projects.
            </p>
          </div>
        </div>

        <div className="col-span-12 mt-12 lg:col-span-9 lg:mt-0">
          <div aria-hidden="true" className="hidden grid-cols-12 gap-x-6 px-4 pb-2 font-mono text-meta text-graphite md:grid">
            <span className="col-span-4">project</span>
            <span className="col-span-5">what it is</span>
            <span className="col-span-2">evidence</span>
          </div>
          <ul className="border-t border-ink">
            {projects.map((project, i) => (
              <ProjectRow
                key={project.slug}
                project={project}
                hidden={filter !== "all" && project.domain !== filter}
                defaultOpen={i === 0}
              />
            ))}
          </ul>

          <div className="mt-10 grid gap-x-6 gap-y-3 sm:grid-cols-[7.5rem_1fr]">
            <p className="text-small text-graphite">Also on GitHub</p>
            <ul className="space-y-2 text-small">
              {alsoBuilt.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-baseline gap-1.5 font-medium underline decoration-rule underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {item.name}
                    <ArrowUpRight size={14} aria-hidden="true" className="translate-y-0.5 transition-transform duration-200 group-hover:-translate-y-0 group-hover:translate-x-0.5" />
                  </a>
                  <span className="text-graphite">, {item.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

