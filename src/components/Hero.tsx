"use client";

import { useRef } from "react";
import { Mail } from "lucide-react";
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

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="wrap flex flex-col gap-12 pb-10 pt-10 md:gap-16 md:pt-14 lg:min-h-[calc(100svh-var(--header-h))] lg:justify-center lg:gap-[clamp(3rem,8vh,6rem)] lg:pb-14"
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

          <div className="mt-9 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center" data-links>
            <span data-hero-hide className="col-span-2">
              <Magnetic className="w-full sm:w-auto" innerClassName="w-full sm:w-auto">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 sm:w-auto rounded-[2px] bg-ink px-5 text-body font-medium text-film transition-transform duration-200 active:translate-y-px"
                >
                  <Mail size={18} aria-hidden="true" />
                  Email me
                </a>
              </Magnetic>
            </span>
            {[
              { href: profile.github, label: "GitHub", Icon: FaGithub },
              { href: profile.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
            ].map(({ href, label, Icon }) => (
              <span key={label} data-hero-hide>
                <Magnetic strength={0.22} className="w-full sm:w-auto" innerClassName="w-full sm:w-auto">
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] border border-ink px-4 sm:w-auto text-body font-medium transition-colors duration-200 hover:bg-sheet"
                  >
                    <Icon size={17} aria-hidden="true" />
                    {label}
                  </a>
                </Magnetic>
              </span>
            ))}
          </div>
          <p className="mt-4 font-mono text-meta text-graphite" data-intro data-hero-hide>
            {profile.email}
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-end">
          <dl className="relative">
            <span aria-hidden="true" data-rule className="absolute inset-x-0 top-0 h-px bg-ink" />
            {profile.characteristics.map((row) => {
              const highlight = row.label === "works on";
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
