"use client";

import SectionHeader from "@/components/SectionHeader";
import { experiences, highlightMetrics } from "@/data/experience";
import { UI_COPY, useLocale } from "@/lib/i18n";

export default function ExperienceSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale].sections.experience;

  return (
    <section id="experience" className="scroll-mt-16">
      <SectionHeader index="02" eyebrow={copy.eyebrow} heading={copy.heading} />

      <div className="mb-2.5 grid gap-2.5 sm:grid-cols-2">
        {highlightMetrics.map((metric) => (
          <div key={metric.label} className="hypr-pane px-3.5 py-2.5">
            <p className="mb-1 font-mono text-[10.5px] tracking-wider text-muted-foreground uppercase">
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

      <div className="grid gap-3 lg:grid-cols-3">
        {experiences.map((role, idx) => (
          <article
            key={`${role.title}-${role.period}`}
            className="hypr-pane flex flex-col justify-between p-3.5 sm:p-4"
          >
            <div>
              <div className="mb-1.5 flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-[2px] border ${
                      idx === 0
                        ? "border-primary bg-primary"
                        : "border-primary/70 bg-transparent"
                    }`}
                  />
                  <h3 className="font-sans text-sm font-bold tracking-tight text-foreground sm:text-[15px]">
                    {role.title}
                  </h3>
                </div>
              </div>

              <p className="mb-2 font-mono text-[10.5px] font-medium text-primary">
                {role.period} · {role.location}
              </p>

              <p className="mb-2 font-sans text-xs font-medium text-muted-foreground">
                {role.organization}
              </p>

              <ul className="space-y-1 font-sans text-[11.5px] leading-snug text-card-foreground/85">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="relative pl-3.5">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 select-none font-mono text-[11px] font-semibold text-primary"
                    >
                      &gt;
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul
              className="mt-2.5 flex flex-wrap gap-1 border-t border-border/60 pt-2.5"
              aria-label={`${role.title} technologies`}
            >
              {role.stack.slice(0, 6).map((tech) => (
                <li
                  key={tech}
                  className="rounded-[4px] border border-border/80 bg-secondary/80 px-1.5 py-0.5 font-mono text-[10px] text-foreground"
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
