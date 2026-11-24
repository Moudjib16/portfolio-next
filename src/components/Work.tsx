import { projects, sections } from "@/content/portfolio";
import ProjectEntry from "./ProjectEntry";

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="work-title">{sections.work.title}</h2>
          <p>{sections.work.intro}</p>
        </div>
        <div className="work">
          {projects.map((p) => (
            <ProjectEntry key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
