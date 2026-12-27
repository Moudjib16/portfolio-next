"use client";

import SectionHeader from "@/components/SectionHeader";
import { experiences, highlightMetrics } from "@/data/experience";
import { UI_COPY, useLocale } from "@/lib/i18n";

export default function ExperienceSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale].sections.experience;

  return (
    <section id="experience" className="scroll-mt-16">
      <SectionHeader
        index="02"
        eyebrow={copy.eyebrow}
        heading={copy.heading}
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {highlightMetrics.map((metric) => (
          <div
            key={metric.label}
            className="hypr-pane p-4"
          >
            <p className="mb-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              {metric.label}
            </p>
            <p className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px]">
              <span className="text-muted-foreground line-through">{metric.before}</span>
              <span className="text-primary" aria-hidden="true">
                -&gt;
              </span>
              <span className="font-semibold text-status-live">{metric.after}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {experiences.map((role, idx) => (
          <article key={`${role.title}-${role.period}`} className="hypr-pane space-y-3 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-[2px] border ${
                    idx === 0
                      ? "border-primary bg-primary"
                      : "border-primary/70 bg-transparent"
                  }`}
                />
                <h3 className="font-sans text-base font-bold tracking-tight text-foreground sm:text-lg">
                  {role.title}
                </h3>
              </div>
              <span className="rounded-[4px] border border-primary/35 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
                {role.period}
              </span>
            </div>

            <p className="font-sans text-sm font-medium text-muted-foreground">
              {role.organization} · {role.location}
            </p>

            <ul className="space-y-2 font-sans text-sm leading-relaxed text-card-foreground/85">
              {role.bullets.map((bullet) => (
                <li key={bullet} className="relative pl-4">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 select-none font-mono text-xs font-semibold text-primary"
                  >
                    &gt;
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={`${role.title} technologies`}>
              {role.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-[4px] border border-border/80 bg-secondary/80 px-2 py-0.5 font-mono text-[11px] text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
