import { profile } from "@/content/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell contact">
        <div className="section-head">
          <h2 id="contact-title">Contact</h2>
          <p>
            I&apos;m open to internships, freelance work and research collaborations in machine learning, software
            and security. I reply in English, French or Arabic.
          </p>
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
