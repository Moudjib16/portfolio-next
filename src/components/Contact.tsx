import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/profile";
import Magnetic from "./Magnetic";
import CopyEmailButton from "./CopyEmailButton";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-ink bg-deep text-on-deep">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10 py-16 md:py-24">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="contact-title" className="heading text-[clamp(2.25rem,4.4vw,3.75rem)]">
            contact
          </h2>
          <p className="mt-5 max-w-[44ch] text-on-deep/80">
            Open to 2027 engineering roles and technical collaborations across security, full-stack, and ML. Write in
            English, French, or Arabic.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.12} className="max-w-full">
              <a
                href={`mailto:${profile.email}`}
                className="display block max-w-full text-[clamp(1.3rem,3.6vw,3.4rem)] leading-[1.1] [overflow-wrap:anywhere] underline decoration-on-deep/30 decoration-1 underline-offset-[0.18em] transition-[text-decoration-color] duration-300 hover:decoration-tape [font-stretch:100%]"
              >
                {profile.email.split("@")[0]}
                <wbr />@{profile.email.split("@")[1]}
              </a>
            </Magnetic>
            <CopyEmailButton email={profile.email} variant="deep" />
          </div>

          <ul className="mt-10 grid gap-px border border-on-deep/20 bg-on-deep/20 sm:grid-cols-2">
            {[
              { href: profile.github, label: "GitHub", detail: "github.com/Moudjib16", Icon: FaGithub },
              { href: profile.linkedin, label: "LinkedIn", detail: "abdelmoudjib-zerrougue", Icon: FaLinkedinIn },
            ].map(({ href, label, detail, Icon }) => (
              <li key={href} className="bg-deep">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-16 items-center gap-3 px-5 py-4 transition-colors duration-200 hover:bg-on-deep/[0.06]"
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="font-medium">{label}</span>
                  <span className="ml-auto font-mono text-meta text-on-deep/60">{detail}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
