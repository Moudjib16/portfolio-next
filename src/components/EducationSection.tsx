"use client";

import SectionHeader from "@/components/SectionHeader";
import { education } from "@/data/education";
import { UI_COPY, useLocale } from "@/lib/i18n";

export default function EducationSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale];

  return (
    <section id="education" className="scroll-mt-16">
      <SectionHeader
        index="06"
        eyebrow={copy.sections.education.eyebrow}
        heading={copy.sections.education.heading}
      />

      <div className="space-y-3">
        <article className="hypr-pane p-6">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-sans text-base font-bold tracking-tight text-foreground sm:text-lg">
              {education.school}
            </h3>
            <span className="rounded-[4px] border border-primary/35 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
              {education.period}
            </span>
          </div>

          <p className="mb-5 font-sans text-sm text-muted-foreground">
            {copy.degreeFrNote ?? education.degree}
          </p>

          <div className="mb-5 space-y-2">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
              {copy.coursework}
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-[4px] border border-border/80 bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] text-foreground"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[4px] border border-border border-l-2 border-l-primary bg-bg-deep/65 p-4 font-sans text-sm leading-relaxed text-card-foreground/85">
            {copy.pfeFrNote ?? education.pfe}
          </div>
        </article>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="hypr-pane p-5">
            <h3 className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              <span className="mr-2 text-primary" aria-hidden="true">
                {"//"}
              </span>
              {copy.certifications}
            </h3>
            <ul className="space-y-2.5 text-sm text-card-foreground/85">
              {education.certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-wrap items-baseline justify-between gap-2 font-sans"
                >
                  <span>
                    <span className="font-semibold text-foreground">{cert.issuer}</span> —{" "}
                    {cert.title}
                  </span>
                  <span className="font-mono text-[11px] text-status-live">{cert.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hypr-pane p-5">
            <h3 className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              <span className="mr-2 text-primary" aria-hidden="true">
                {"//"}
              </span>
              {copy.languages}
            </h3>
            <ul className="flex flex-wrap gap-2 text-xs">
              {education.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="rounded-[4px] border border-border/80 bg-secondary/80 px-3 py-1.5 font-mono text-muted-foreground"
                >
                  <span className="font-semibold text-foreground">{lang.name}</span>{" "}
                  <span>({lang.level})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
