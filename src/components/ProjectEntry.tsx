import Image from "next/image";
import type { Project } from "@/content/portfolio";
import { printouts } from "@/content/portfolio";

export function Status({ status }: { status: Project["status"] }) {
  if (status !== "in progress") return null;
  return <p className="status">In progress</p>;
}

export function Points({ points }: { points: string[] }) {
  if (!points.length) return null;
  return (
    <ul className="points">
      {points.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}

export function Stack({ stack }: { stack: string[] }) {
  if (!stack.length) return null;
  return (
    <p className="stack">
      <strong>Built with</strong> {stack.join(", ")}
    </p>
  );
}

export function Links({ project }: { project: Project }) {
  return (
    <p className="project-links">
      {project.links.map((l) => (
        <a key={l.href} href={l.href}>
          {l.label}
          <span className="sr-only"> for {project.name}</span>
        </a>
      ))}
    </p>
  );
}

export default function ProjectEntry({ project }: { project: Project }) {
  const printout = printouts[project.slug];
  return (
    <article className="project" aria-labelledby={`p-${project.slug}`}>
      <div className="project-head">
        <h3 id={`p-${project.slug}`}>{project.name}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <Status status={project.status} />
        <Links project={project} />
        {printout && (
          <figure className="printout clipped">
            <Image
              src={`/${printout.src}`}
              alt={printout.alt}
              width={printout.width}
              height={printout.height}
              sizes="(min-width: 980px) 420px, 100vw"
            />
            <figcaption>{printout.caption}</figcaption>
          </figure>
        )}
      </div>
      <div className="project-body">
        <p className="project-summary">{project.summary}</p>
        <Points points={project.points} />
        {project.metrics && (
          <dl className="readings">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Stack stack={project.stack} />
        {project.note && <p className="note">{project.note}</p>}
      </div>
    </article>
  );
}
