import SectionHeader from "@/components/SectionHeader";
import { experiences, highlightMetrics } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience">
      <SectionHeader
        index="02"
        eyebrow="INFRASTRUCTURE"
        heading="Infrastructure & Experience"
      />

      <div className="mb-10 grid gap-3 sm:grid-cols-2">
        {highlightMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-border border-l-2 border-l-primary bg-card/90 p-4"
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

      <div className="relative space-y-10 border-l border-border pl-6 sm:pl-7">
        {experiences.map((role, idx) => (
          <article key={`${role.title}-${role.period}`} className="relative space-y-3">
            <span
              aria-hidden="true"
              className={`absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-[2px] border sm:-left-[34px] ${
                idx === 0
                  ? "border-primary bg-primary"
                  : "border-primary/70 bg-background"
              }`}
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans text-base font-bold tracking-tight text-foreground sm:text-lg">
                {role.title}
              </h3>
              <span className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
                {role.period}
              </span>
            </div>

            <p className="font-sans text-sm font-medium text-muted-foreground">
              {role.organization} · {role.location}
            </p>

            <ul className="space-y-2.5 font-sans text-sm leading-relaxed text-muted-foreground">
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
                  className="rounded border border-border bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] text-foreground"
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
