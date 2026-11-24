import { experience, sections } from "@/content/portfolio";
import { Points, Stack } from "./ProjectEntry";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="experience-title">{sections.experience.title}</h2>
          <p>{sections.experience.intro}</p>
        </div>
        <ol className="timeline">
          {experience.map((r) => (
            <li key={r.org} className="role">
              <p className="role-period">{r.period}</p>
              <div className="role-body">
                <h3>{r.title}</h3>
                <p className="role-org">
                  {r.org}
                  {r.unit ? `, ${r.unit}` : ""}. {r.place}
                </p>
                <Points points={r.points} />
                <Stack stack={r.stack} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
