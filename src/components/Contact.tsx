import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/profile";
import Magnetic from "./Magnetic";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-ink bg-ink text-film">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10 py-16 md:py-24">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="contact-title" className="heading text-[clamp(2.25rem,4.4vw,3.75rem)]">
            contact
          </h2>
          <p className="mt-5 max-w-[44ch] text-film/75">
            Email is the fastest way to reach me. You can write in English, French or Arabic.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <Magnetic strength={0.12} className="max-w-full">
            <a
              href={`mailto:${profile.email}`}
              className="display block max-w-full text-[clamp(1.3rem,3.6vw,3.4rem)] leading-[1.1] [overflow-wrap:anywhere] underline decoration-film/30 decoration-1 underline-offset-[0.18em] transition-[text-decoration-color] duration-300 hover:decoration-tape [font-stretch:100%]"
            >
              {profile.email.split("@")[0]}
              <wbr />@{profile.email.split("@")[1]}
            </a>
          </Magnetic>

          <ul className="mt-10 grid gap-px border border-film/20 bg-film/20 sm:grid-cols-2">
            {[
              { href: profile.github, label: "GitHub", detail: "github.com/Moudjib16", Icon: FaGithub, external: true },
              { href: profile.linkedin, label: "LinkedIn", detail: "abdelmoudjib-zerrougue", Icon: FaLinkedinIn, external: true },
              ...profile.cv.map((file) => ({ href: file.href, label: file.label, detail: "pdf", Icon: Download, external: false })),
            ].map(({ href, label, detail, Icon, external }) => (
              <li key={href} className="bg-ink">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : { download: true })}
                  className="group flex min-h-16 items-center gap-3 px-5 py-4 transition-colors duration-200 hover:bg-film/[0.06]"
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="font-medium">{label}</span>
                  <span className="ml-auto font-mono text-meta text-film/60">{detail}</span>
                  {external && (
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
