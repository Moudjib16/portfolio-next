import SectionHeader from "@/components/SectionHeader";
import { experiences, highlightMetrics } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience">
      <SectionHeader command="Read" arg="experience.md" heading="/experience" />

      <div className="mb-10 grid gap-3 sm:grid-cols-2">
        {highlightMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-border bg-card p-4"
          >
            <p className="mb-2 text-xs text-muted-foreground">{metric.label}</p>
            <p className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="text-muted-foreground line-through">{metric.before}</span>
              <span className="text-muted-foreground" aria-hidden="true">
                →
              </span>
              <span className="font-semibold text-primary">{metric.after}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-10">
        {experiences.map((role) => (
          <article key={`${role.title}-${role.period}`} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-foreground sm:text-lg">
                {role.title}
              </h3>
              <span className="text-xs font-medium text-primary">{role.period}</span>
            </div>

            <p className="text-xs text-muted-foreground">
              {role.organization} · {role.location}
            </p>

            <ul className="space-y-2.5 border-l border-border pl-5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {role.bullets.map((bullet) => (
                <li key={bullet} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-5 top-0 select-none font-semibold text-primary"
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
                  className="rounded-md border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] text-foreground"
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
