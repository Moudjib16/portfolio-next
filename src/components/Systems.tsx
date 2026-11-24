import { sections, systems } from "@/content/portfolio";
import { Links, Points, Stack, Status } from "./ProjectEntry";

export default function Systems() {
  return (
    <section id="systems" className="section" aria-labelledby="systems-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="systems-title">{sections.systems.title}</h2>
          <p>{sections.systems.intro}</p>
        </div>
        <div className="systems">
          {systems.map((s) => (
            <article key={s.slug} className="system film clipped" aria-labelledby={`s-${s.slug}`}>
              <h3 id={`s-${s.slug}`}>{s.name}</h3>
              <p className="project-tagline">{s.tagline}</p>
              <Status status={s.status} />
              <p>{s.summary}</p>
              <Points points={s.points} />
              {s.note && <p className="note">{s.note}</p>}
              <Stack stack={s.stack} />
              <Links project={s} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
