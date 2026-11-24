import { sections, skills } from "@/content/portfolio";
import Tech from "./Tech";

export default function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-title">
      <div className="shell">
        <h2 id="skills-title" className="section-title" data-split>
          {sections.skills.title}
        </h2>
      </div>
      <div>
        {skills.map((row, i) => (
          <div key={i} className={i % 2 ? "marquee" : "marquee marquee-outline"} data-marquee>
            <div className="marquee-track">
              <ul className="marquee-copy">
                {row.map((s) => (
                  <li key={s}>
                    <Tech name={s} />
                  </li>
                ))}
              </ul>
              <ul className="marquee-copy" aria-hidden="true">
                {row.map((s) => (
                  <li key={s}>
                    <Tech name={s} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
