import { profile, sections } from "@/content/portfolio";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="about-title" className="section-title" data-split>
            {sections.about.title}
          </h2>
        </div>
        <div className="about">
          <div className="about-text" data-reveal>
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="facts" data-reveal>
            <div className="fact">
              <h3>Languages</h3>
              <dl>
                {profile.languages.map((l) => (
                  <div key={l.name} style={{ display: "contents" }}>
                    <dt>{l.name}</dt>
                    <dd>{l.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="fact">
              <h3>Based in</h3>
              <p>{profile.location}</p>
            </div>
            <div className="fact">
              <h3>Elsewhere</h3>
              <p>
                <a href={profile.links.github}>GitHub</a>
                {"  "}
                <span aria-hidden="true">/</span>
                {"  "}
                <a href={profile.links.linkedin}>LinkedIn</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
