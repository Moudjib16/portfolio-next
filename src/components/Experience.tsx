import { experience, sections } from "@/content/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="experience-title" className="section-title" data-split>
            {sections.experience.title}
          </h2>
          <p className="section-intro">{sections.experience.intro}</p>
        </div>
        <ol className="timeline" data-timeline>
          <li className="timeline-line" aria-hidden="true">
            <span />
          </li>
          {experience.map((r) => (
            <li key={r.org} className="role">
              <span className="role-dot" aria-hidden="true" />
              <p className="role-period">{r.period}</p>
              <div className="role-body" data-reveal>
                <h3>{r.title}</h3>
                <p className="role-org">
                  {r.org}
                  {r.unit ? `, ${r.unit}` : ""}. {r.place}
                </p>
                <ul className="points">
                  {r.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {r.stack.length > 0 && <p className="stack">{r.stack.join(", ")}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
