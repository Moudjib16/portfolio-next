import { profile } from "@/content/portfolio";
import Matrix from "./Matrix";

export default function Hero() {
  return (
    <section className="shell hero" aria-labelledby="hero-name">
      <div>
        <h1 id="hero-name" className="hero-name">
          {profile.name}
        </h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-lead">{profile.lead}</p>
        <p className="hero-intro">
          {profile.intro} Based in {profile.location}.
        </p>
        <div className="link-row">
          <a className="button button-primary" href="#work">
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
      <Matrix />
    </section>
  );
}
