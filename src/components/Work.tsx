import { areaLabel, projects, sections } from "@/content/portfolio";
import type { Project } from "@/content/portfolio";
import Image from "next/image";

function Plate({ plate }: { plate: Project["plate"] }) {
  return (
    <div className="plate">
      <p className={plate.count ? "plate-value" : "plate-value is-text"}>
        {plate.count ? (
          <span data-count={plate.count.to} data-decimals={plate.count.decimals}>
            {plate.value}
          </span>
        ) : (
          plate.value
        )}
      </p>
      <p className="plate-label">{plate.label}</p>
    </div>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <article id={`p-${p.slug}`} className="card" data-area={p.area} data-card aria-labelledby={`t-${p.slug}`}>
      <div className="card-top">
        <span className="card-area">{areaLabel[p.area]}</span>
        <span className="card-status">{p.status === "in progress" ? "In progress" : "Complete"}</span>
      </div>
      <Plate plate={p.plate} />
      {p.image && (
        <div className="card-media">
          <Image src={`/${p.image.src}`} alt={p.image.alt} width={800} height={600} sizes="440px" />
        </div>
      )}
      <h3 id={`t-${p.slug}`}>{p.name}</h3>
      <p className="card-tagline">{p.tagline}</p>
      <p className="card-summary">{p.summary}</p>
      {p.points.length > 0 && (
        <ul className="points">
          {p.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      )}
      {p.metrics && (
        <p className="card-metrics">
          {p.metrics.map((m) => (
            <span key={m.label}>
              <strong>{m.value}</strong> {m.label}
            </span>
          ))}
        </p>
      )}
      <p className="stack">{p.stack.join(", ")}</p>
      {p.note && <p className="note">{p.note}</p>}
      <p className="card-links">
        {p.links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
            <span className="sr-only"> for {p.name}</span>
          </a>
        ))}
      </p>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="work" data-work aria-labelledby="work-title">
      <div className="work-pin" data-work-pin>
        <div className="shell section-head">
          <h2 id="work-title" className="section-title" data-split>
            {sections.work.title}
          </h2>
          <p className="section-intro">{sections.work.intro}</p>
        </div>
        <div className="work-track" data-work-track>
          {projects.map((p) => (
            <Card key={p.slug} p={p} />
          ))}
        </div>
        <div className="work-rail" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
