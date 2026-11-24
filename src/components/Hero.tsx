import { profile } from "@/content/portfolio";
import Bridge from "./Bridge";

export default function Hero() {
  return (
    <section id="top" className="hero" data-hero aria-labelledby="hero-name">
      <div className="shell">
        <h1 id="hero-name" className="hero-name" data-hero-name data-hero-hide>
          <span className="hero-line">{profile.first}</span>
          <span className="hero-line">{profile.last}</span>
        </h1>
        <p className="hero-builds" data-hero-fade data-hero-hide>
          {profile.role}. I build{" "}
          <span className="rotator" data-rotator>
            {profile.builds.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </span>
        </p>
      </div>

      <Bridge id="hero" className="hero-bridge" />

      <div className="shell hero-foot">
        <div data-hero-fade data-hero-hide>
          <p className="hero-lead">{profile.lead}</p>
          <div className="link-row">
            <a className="button button-solid" href="#work" data-magnetic>
              See my work
            </a>
            <a className="button" href={`mailto:${profile.email}`} data-magnetic>
              Email me
            </a>
          </div>
        </div>
        <p className="hero-intro" data-hero-fade data-hero-hide>
          {profile.intro}
        </p>
      </div>
    </section>
  );
}
