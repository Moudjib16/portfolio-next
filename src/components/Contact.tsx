import { profile, sections } from "@/content/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell contact">
        <div className="section-head">
          <h2 id="contact-title">{sections.contact.title}</h2>
          <p>{sections.contact.intro}</p>
        </div>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact-links">
          <a className="button" href={profile.links.github}>
            GitHub
          </a>
          <a className="button" href={profile.links.linkedin}>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
