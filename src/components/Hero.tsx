"use client";

import { useRef } from "react";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import Magnetic from "./Magnetic";
import CopyEmailButton from "./CopyEmailButton";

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
            return tl.from(
              self.chars,
              { yPercent: 105, duration: 1.0, stagger: 0.022 },
              0,
            );
          },
        });

        tl.from(q("[data-intro]"), { y: 16, autoAlpha: 0, duration: 0.85, stagger: 0.07 }, 0.35)
          .from(q("[data-links] > *"), { y: 12, autoAlpha: 0, duration: 0.65, stagger: 0.05 }, 0.52)
          .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.85, stagger: 0.05 }, 0.4)
          .from(q("[data-cell]"), { autoAlpha: 0, x: -6, duration: 0.55, stagger: 0.04 }, 0.58)
          .from(q("[data-proof]"), { y: 12, autoAlpha: 0, duration: 0.6, stagger: 0.05 }, 0.65);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="wrap flex flex-col gap-10 pb-14 pt-8 md:gap-12 md:pt-12 lg:pb-16"
    >
      <div className="border-b border-ink pb-6 md:pb-8">
        <h1
          className="display text-[clamp(2.35rem,7.8vw,6.75rem)] [font-kerning:normal]"
          data-hero-hide
        >
          <span className="block" data-name>
            {profile.first}
          </span>
          <span className="block" data-name>
            {profile.last}
          </span>
        </h1>
        <p className="mt-4 max-w-[44ch] heading text-[clamp(1.25rem,2.4vw,1.9rem)] text-graphite" data-intro data-hero-hide>
          {profile.headline}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <div className="max-w-[58ch] space-y-4 text-lead">
            {profile.intro.map((p) => (
              <p key={p} data-intro data-hero-hide>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center" data-links>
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
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] border border-ink px-4 sm:w-auto text-body font-medium transition-colors duration-200 hover:bg-sheet"
                  >
                    <Icon size={17} aria-hidden="true" />
                    {label}
                  </a>
                </Magnetic>
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5" data-intro data-hero-hide>
            <p className="font-mono text-meta text-graphite">{profile.email}</p>
            <CopyEmailButton email={profile.email} />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <dl className="relative">
            <span aria-hidden="true" data-rule className="absolute inset-x-0 top-0 h-px bg-ink" />
            {profile.characteristics.map((row) => {
              const highlight = row.label === "focus";
              return (
                <div
                  key={row.label}
                  className="relative grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 py-2.5 sm:grid-cols-[7.5rem_1fr]"
                >
                  <dt className="font-mono text-meta text-graphite" data-cell data-hero-hide>
                    {row.label}
                  </dt>
                  <dd className="text-small" data-cell data-hero-hide>
                    {highlight ? (
                      <span className="tape box-decoration-clone rounded-[2px] px-1.5 py-0.5 font-medium">{row.value}</span>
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

      {/* Above-the-fold proof strip: 4 verified facts in 3 seconds */}
      <dl className="grid grid-cols-2 border-l border-t border-ink bg-sheet lg:grid-cols-4">
        {profile.proof.map((item) => (
          <div key={item.label} data-proof data-hero-hide className="border-b border-r border-ink p-4 md:p-5">
            <dt className="display num text-[clamp(1.75rem,3vw,2.5rem)]">{item.value}</dt>
            <dd className="mt-1 font-mono text-meta leading-snug text-graphite">{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
