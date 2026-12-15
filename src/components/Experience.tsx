"use client";

import { useRef } from "react";
import { Award, Flag } from "lucide-react";
import { education, timeline } from "@/data/experience";
import { profile } from "@/data/profile";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import NetworkPath from "./NetworkPath";

const kindLabel = { internship: "internship", certificate: "certificate", competition: "ctf" } as const;

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  // Each entry's top rule draws across, then its text settles in.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const entries = gsap.utils.toArray<HTMLElement>("[data-entry]", root.current);
        entries.forEach((entry) => {
          const rule = entry.querySelector("[data-entry-rule]");
          const body = entry.querySelectorAll("[data-entry-body]");
          gsap.set(rule, { scaleX: 0, transformOrigin: "0 50%" });
          gsap.set(body, { autoAlpha: 0, y: 16 });
          ScrollTrigger.create({
            trigger: entry,
            start: "top 94%",
            once: true,
            onEnter: () => {
              gsap.to(rule, { scaleX: 1, duration: 1.1 });
              gsap.to(body, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.1 });
            },
          });
        });
      });
    },
    { scope: root },
  );

  const internships = timeline.filter((e) => e.kind === "internship");
  const credentials = timeline.filter((e) => e.kind !== "internship");

  return (
    <section ref={root} id="experience" aria-labelledby="experience-title" className="border-t border-ink">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-16 py-16 md:py-24">
        <div className="col-span-12 lg:col-span-8">
          <h2 id="experience-title" className="heading text-[clamp(2.25rem,4.4vw,3.75rem)]">
            experience
          </h2>
          <p className="mt-5 max-w-[56ch] text-small text-graphite">
            Three engineering internships (newest first), followed by verified certifications and CTF work.
          </p>

          <ol className="mt-10 border-b border-ink">
            {internships.map((entry) => (
              <li
                key={`${entry.period}-${entry.title}`}
                data-entry
                className="relative grid grid-cols-1 gap-x-6 gap-y-2 py-8 sm:grid-cols-[9rem_1fr]"
              >
                <span aria-hidden="true" data-entry-rule className="absolute inset-x-0 top-0 h-px bg-ink" />
                <p data-entry-body className="flex gap-3 font-mono text-meta text-graphite sm:flex-col sm:gap-1">
                  <span className="num text-ink">{entry.period}</span>
                  <span>{kindLabel[entry.kind]}</span>
                </p>
                <div>
                  <h3 data-entry-body className="heading text-[clamp(1.35rem,2vw,1.625rem)]">
                    {entry.title}
                  </h3>
                  <p data-entry-body className="mt-1.5 text-small text-graphite">
                    {entry.org}
                    {entry.unit && `, ${entry.unit}`}
                    {entry.place && `, ${entry.place}`}
                  </p>
                  <ul data-entry-body className="mt-4 max-w-[68ch] space-y-2.5">
                    {entry.points.map((point) => (
                      <li key={point} className="grid grid-cols-[1.25rem_1fr]">
                        <span aria-hidden="true" className="mt-[0.8em] h-px w-2.5 bg-ink" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {entry.stack && (
                    <ul data-entry-body className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools">
                      {entry.stack.map((tool) => (
                        <li key={tool} className="rounded-[2px] border border-rule px-2 py-0.5 font-mono text-meta">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.figure === "network-path" && (
                    <div data-entry-body>
                      <NetworkPath />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <h3 className="font-mono text-meta text-graphite">certifications &amp; ctf</h3>
            <ol className="mt-3 border-b border-rule">
              {credentials.map((entry) => {
                const Icon = entry.kind === "certificate" ? Award : Flag;
                return (
                  <li
                    key={`${entry.period}-${entry.title}`}
                    data-entry
                    className="relative grid grid-cols-1 gap-x-6 gap-y-2 py-4 sm:grid-cols-[9rem_1fr]"
                  >
                    <span aria-hidden="true" data-entry-rule className="absolute inset-x-0 top-0 h-px bg-rule" />
                    <p data-entry-body className="flex gap-3 font-mono text-meta text-graphite sm:flex-col sm:gap-1">
                      <span className="num text-ink">{entry.period}</span>
                      <span>{kindLabel[entry.kind]}</span>
                    </p>
                    <div data-entry-body className="flex items-start gap-3">
                      <Icon size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                      <p>
                        <span className="font-semibold">{entry.title}</span>
                        <span className="text-graphite">, {entry.org}. </span>
                        <span className="text-graphite">{entry.points.join(" ")}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <aside aria-labelledby="education-title" className="col-span-12 lg:col-span-4">
          <div className="border border-ink bg-sheet p-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <h2 id="education-title" className="heading text-[1.75rem]">
              education
            </h2>
            <p className="mt-5 font-mono text-meta text-graphite num">{education.period}</p>
            <p className="mt-1 font-semibold">
              {education.short}
              <span className="font-normal text-graphite">, {education.school}</span>
            </p>
            <p className="mt-3 text-small">{education.degree}</p>
            <p className="mt-4 text-small">{education.pfe}</p>

            <h3 className="mt-7 text-small font-semibold">Coursework</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {education.coursework.map((c) => (
                <li key={c} className="rounded-[2px] border border-rule bg-film px-2 py-0.5 text-small">
                  {c}
                </li>
              ))}
            </ul>

            <h3 className="mt-7 text-small font-semibold">Languages</h3>
            <dl className="mt-2 border-t border-rule">
              {profile.languages.map((l) => (
                <div key={l.name} className="grid grid-cols-[5.5rem_1fr] border-b border-rule py-2 text-small">
                  <dt className="font-medium">{l.name}</dt>
                  <dd className="text-graphite">{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
