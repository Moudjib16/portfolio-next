"use client";

import { useRef } from "react";
import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import Magnetic from "./Magnetic";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.set(q("[data-hero-hide]"), { visibility: "visible" });

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        SplitText.create(q("[data-name]"), {
          type: "chars",
          mask: "chars",
          autoSplit: true,
          onSplit(self) {
            // The timeline is rebuilt if fonts load late and the split re-runs.
            return tl.from(
              self.chars,
              { yPercent: 105, duration: 1.15, stagger: 0.028 },
              0,
            );
          },
        });

        tl.from(q("[data-intro]"), { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.45)
          .from(q("[data-links] > *"), { y: 14, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, 0.65)
          .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.9, stagger: 0.06 }, 0.5)
          .from(q("[data-cell]"), { autoAlpha: 0, x: -6, duration: 0.6, stagger: 0.05 }, 0.7);
      });
    },
    { scope: root },
  );

  const [primaryCv, generalCv] = profile.cv;

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="wrap flex flex-col justify-between gap-12 pb-10 pt-10 md:gap-16 md:pt-14 lg:min-h-[calc(100svh-var(--header-h))] lg:pb-14"
    >
      <h1
        className="display text-[clamp(2.4rem,10.4vw,9.5rem)] [font-kerning:normal]"
        data-hero-hide
      >
        <span className="block" data-name>
          {profile.first}
        </span>
        <span className="block" data-name>
          {profile.last}
        </span>
      </h1>

      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <div className="max-w-[58ch] space-y-4 text-lead">
            {profile.intro.map((p) => (
              <p key={p} data-intro data-hero-hide>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-2 gap-y-3" data-links>
            <span data-hero-hide>
              <Magnetic>
                <a
                  href={primaryCv.href}
                  download
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-[2px] bg-ink px-5 text-body font-medium text-film transition-transform duration-200 active:translate-y-px"
                >
                  <Download size={18} aria-hidden="true" />
                  Download my CV
                  <span className="font-mono text-meta text-film/70">pdf</span>
                </a>
              </Magnetic>
            </span>
            {[
              { href: profile.github, label: "GitHub", Icon: FaGithub },
              { href: profile.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
              { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <span key={label} data-hero-hide>
                <Magnetic strength={0.22}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="inline-flex min-h-12 items-center gap-2 rounded-[2px] border border-ink px-4 text-body font-medium transition-colors duration-200 hover:bg-sheet"
                  >
                    <Icon size={17} aria-hidden="true" />
                    {label}
                  </a>
                </Magnetic>
              </span>
            ))}
          </div>
          <p className="mt-4 text-small text-graphite" data-intro data-hero-hide>
            That CV leads with security and networks. There&apos;s also a{" "}
            <a href={generalCv.href} download className="text-ink underline hover:decoration-2">
              general one
            </a>
            .
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-end">
          <dl className="relative">
            <span aria-hidden="true" data-rule className="absolute inset-x-0 top-0 h-px bg-ink" />
            {profile.characteristics.map((row) => {
              const highlight = row.label === "next";
              return (
                <div
                  key={row.label}
                  className="relative grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 py-3 sm:grid-cols-[7.5rem_1fr]"
                >
                  <dt className="font-mono text-meta text-graphite" data-cell data-hero-hide>
                    {row.label}
                  </dt>
                  <dd className="text-small" data-cell data-hero-hide>
                    {highlight ? (
                      <span className="tape box-decoration-clone rounded-[2px] px-1.5 py-0.5">{row.value}</span>
                    ) : (
                      row.value
                    )}
                  </dd>
                  <span aria-hidden="true" data-rule className="absolute inset-x-0 bottom-0 h-px bg-rule" />
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
