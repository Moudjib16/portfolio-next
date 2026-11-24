import { profile, sections } from "@/content/portfolio";
import Bridge from "./Bridge";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="shell">
        <h2 id="contact-title" className="contact-title" data-split>
          {sections.contact.title}
        </h2>
        <div className="contact-body">
          <p className="section-intro" data-reveal>
            {sections.contact.intro}
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`} data-wave aria-label={`Email ${profile.email}`}>
            {profile.email}
          </a>
          <div className="contact-links" data-reveal>
            <a className="button" href={profile.links.github} data-magnetic>
              GitHub
            </a>
            <a className="button" href={profile.links.linkedin} data-magnetic>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <Bridge id="footer" className="contact-bridge" />
    </section>
  );
}
