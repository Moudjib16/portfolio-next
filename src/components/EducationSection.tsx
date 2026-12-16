import SectionHeader from "@/components/SectionHeader";
import { education } from "@/data/education";

export default function EducationSection() {
  return (
    <section id="education">
      <SectionHeader command="Read" arg="education.md" heading="/education" />

      <div className="space-y-6">
        <article className="rounded-xl border border-border bg-card p-6">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-foreground sm:text-lg">
              {education.school}
            </h3>
            <span className="text-xs font-medium text-primary">{education.period}</span>
          </div>

          <p className="mb-4 text-xs text-muted-foreground sm:text-sm">
            {education.degree}
          </p>

          <div className="mb-5 space-y-2">
            <p className="text-xs font-semibold text-foreground">Relevant coursework</p>
            <ul className="flex flex-wrap gap-1.5">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-md border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] text-foreground"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-l border-border pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <p className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-4 top-0 select-none font-semibold text-primary"
              >
                &gt;
              </span>
              {education.pfe}
            </p>
          </div>
        </article>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="text-primary" aria-hidden="true">
                #{" "}
              </span>
              Certifications
            </h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {education.certifications.map((cert) => (
                <li key={cert.title} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <span className="font-semibold text-foreground">{cert.issuer}</span> —{" "}
                    {cert.title}
                  </span>
                  <span className="text-[11px] text-primary">{cert.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="text-primary" aria-hidden="true">
                #{" "}
              </span>
              Languages
            </h3>
            <ul className="flex flex-wrap gap-2 text-xs">
              {education.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="rounded-md border border-border bg-secondary/70 px-3 py-1.5 text-muted-foreground"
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
