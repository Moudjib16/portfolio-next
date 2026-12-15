"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { alsoBuilt, domainLabel, projects } from "@/data/projects";
import type { Domain } from "@/data/types";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import FlagshipCard from "./FlagshipCard";
import ProjectRow from "./ProjectRow";

type Filter = "all" | Domain;

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "all" },
  { key: "security", label: domainLabel.security },
  { key: "web", label: domainLabel.web },
  { key: "ml", label: domainLabel.ml },
  { key: "mobile", label: domainLabel.mobile },
];

const count = (key: Filter) =>
  key === "all" ? projects.length : projects.filter((p) => p.domain === key).length;

const flagships = projects.filter((p) => p.featured);
const ledger = projects.filter((p) => !p.featured);

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [openSlugs, setOpenSlugs] = useState<Set<string>>(() => new Set([ledger[0]?.slug].filter(Boolean)));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-flagship], [data-row]", root.current);
        gsap.set(items, { autoAlpha: 0, y: 20 });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.06, overwrite: true }),
        });
      });
    },
    { scope: root },
  );

  const choose = (key: Filter) => {
    if (key === filter) return;
    const items = gsap.utils.toArray<HTMLElement>("[data-flagship], [data-row]", root.current);
    gsap.set(items, { autoAlpha: 1, y: 0 });
    setFilter(key);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  const toggleRow = (slug: string) => {
    setOpenSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const visibleLedger = filter === "all" ? ledger : ledger.filter((p) => p.domain === filter);
  const allLedgerOpen = visibleLedger.length > 0 && visibleLedger.every((p) => openSlugs.has(p.slug));

  const toggleAllLedger = () => {
    setOpenSlugs((prev) => {
      const next = new Set(prev);
      if (allLedgerOpen) visibleLedger.forEach((p) => next.delete(p.slug));
      else visibleLedger.forEach((p) => next.add(p.slug));
      return next;
    });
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
              Flagship deployments and systems on top, followed by the full engineering ledger. Model scores come
              from held-out test sets.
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
                    <span className={`num font-mono text-meta ${on ? "text-tape-ink" : "text-graphite"}`}>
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
          {/* Tier 1: Flagship Case Studies (always open with visual evidence) */}
          <div className="space-y-6">
            {flagships.map((project) => (
              <FlagshipCard
                key={project.slug}
                project={project}
                hidden={filter !== "all" && project.domain !== filter}
              />
            ))}
          </div>

          {/* Tier 2: Engineering Ledger */}
          {visibleLedger.length > 0 && (
            <div className="mt-14">
              <div className="mb-2 flex items-end justify-between gap-4 md:px-4">
                <p className="font-mono text-meta text-graphite">additional systems &amp; builds</p>
                <button
                  type="button"
                  onClick={toggleAllLedger}
                  className="print:hidden inline-flex min-h-9 items-center rounded-[2px] border border-rule px-2.5 font-mono text-meta text-graphite transition-colors hover:border-ink hover:text-ink"
                >
                  {allLedgerOpen ? "collapse all" : "expand all"}
                </button>
              </div>
              <ul className="border-t border-ink">
                {ledger.map((project) => (
                  <ProjectRow
                    key={project.slug}
                    project={project}
                    hidden={filter !== "all" && project.domain !== filter}
                    open={openSlugs.has(project.slug)}
                    onToggle={() => toggleRow(project.slug)}
                  />
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 grid gap-x-6 gap-y-3 border-t border-rule pt-8 sm:grid-cols-[8.5rem_1fr]">
            <p className="font-mono text-meta text-graphite">also on github</p>
            <ul className="space-y-2 text-small">
              {alsoBuilt.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-baseline gap-1 font-medium underline decoration-rule underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {item.name}
                    <ArrowUpRight size={14} aria-hidden="true" className="translate-y-0.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                  {item.demoHref && (
                    <>
                      {" "}
                      <a
                        href={item.demoHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-baseline gap-0.5 font-mono text-meta text-graphite underline decoration-rule underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                      >
                        (live demo
                        <ArrowUpRight size={12} aria-hidden="true" className="translate-y-0.5" />)
                      </a>
                    </>
                  )}
                  <span className="text-graphite"> — {item.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
