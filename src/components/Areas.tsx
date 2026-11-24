import { areaLabel, areas, projects, sections } from "@/content/portfolio";
import Tech from "./Tech";

/** One span of cable with hangers, drawn behind each panel. */
function Arc() {
  const hangers = Array.from({ length: 23 }, (_, i) => 60 + i * 50);
  // Cable: M0 30 Q600 560 1200 30, so y(t) for x = 1200 t.
  const y = (x: number) => {
    const t = x / 1200;
    return (1 - t) * (1 - t) * 30 + 2 * t * (1 - t) * 560 + t * t * 30;
  };
  return (
    <svg className="area-arc" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 30 Q600 560 1200 30" />
      <path d="M0 312 H1200" />
      <g className="arc-hangers">
        {hangers.map((x) => (
          <path key={x} d={`M${x} ${Math.round(y(x))} V312`} />
        ))}
      </g>
    </svg>
  );
}

export default function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-title">
      <div className="shell areas-head section-head">
        <h2 id="areas-title" className="section-title" data-split>
          {sections.areas.title}
        </h2>
      </div>
      <div>
        {areas.map((a) => (
          <article key={a.key} className="area" data-area={a.key} data-area-panel aria-labelledby={`area-${a.key}`}>
            <Arc />
            <div className="shell area-inner">
              <div>
                <p className="area-tag">{areaLabel[a.key]}</p>
                <h3 id={`area-${a.key}`} className="area-title">
                  {a.title}
                </h3>
              </div>
              <div className="area-side">
                <p className="area-text">{a.text}</p>
                <div>
                  <h4 className="sr-only">Tools</h4>
                  <ul className="area-tools">
                    {a.tools.map((t) => (
                      <li key={t}>
                        <Tech name={t} />
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="area-side-label">Projects</h4>
                  <ul className="area-projects">
                    {projects
                      .filter((p) => p.area === a.key)
                      .map((p) => (
                        <li key={p.slug}>{p.name}</li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
