import { profile } from "@/content/portfolio";
import Viewer from "./Viewer";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section className="shell hero" aria-labelledby="hero-name">
      <div className="hero-top">
        <div>
          <h1 id="hero-name" className="hero-name">
            <span>{first}</span>
            <span>{rest.join(" ")}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
        </div>
        <div className="hero-side">
          <p className="hero-lead">{profile.lead}</p>
          <p className="hero-intro">
            {profile.intro} Based in {profile.location}.
          </p>
          <div className="link-row">
            <a className="button button-solid" href="#work">
              See my work
            </a>
            <a className="button" href={profile.links.github}>
              GitHub
            </a>
            <a className="button" href={profile.links.linkedin}>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <Viewer />
    </section>
  );
}
