"use client";

import { useRef } from "react";
import { offTheClock } from "@/data/offTheClock";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import Tiling from "./Tiling";

export default function OffTheClock() {
  const root = useRef<HTMLElement>(null);
  const [archCard, ...rest] = offTheClock;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-otc]", root.current);
        gsap.set(items, { autoAlpha: 0, y: 18 });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.08, overwrite: true }),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="off-the-clock" aria-labelledby="otc-title" className="border-t border-ink">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-4">
          <h2 id="otc-title" className="heading col-span-12 text-[clamp(2.25rem,4.4vw,3.75rem)] lg:col-span-5">
            off the clock
          </h2>
          <p className="col-span-12 max-w-[48ch] text-small text-graphite lg:col-span-6 lg:col-start-7">
            What happens outside coursework and client work.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-6">
          <article
            data-otc
            data-glow
            className="col-span-12 flex flex-col justify-between gap-6 border border-ink bg-sheet p-5 md:p-6 lg:col-span-6"
          >
            <div>
              <h3 className="heading text-[clamp(1.25rem,1.9vw,1.55rem)]">{archCard.title}</h3>
              <div className="mt-3 max-w-[52ch] space-y-2 text-small">
                {archCard.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <Tiling />
          </article>

          <div className="col-span-12 border-t border-ink bg-sheet lg:col-span-6">
            {rest.map((card) => {
              const facts = card.facts?.filter((f) => f.value.trim() !== "") ?? [];
              return (
                <article
                  key={card.id}
                  data-otc
                  className="border-b border-l border-r border-ink p-5 md:p-6"
                >
                  <h3 className="heading text-[clamp(1.15rem,1.7vw,1.4rem)]">{card.title}</h3>
                  <div className="mt-2.5 max-w-[56ch] space-y-2 text-small text-graphite">
                    {card.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {facts.length > 0 && (
                    <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                      {facts.map((f) => (
                        <div key={f.label} className="flex items-baseline gap-2">
                          <dt className="font-mono text-meta text-graphite">{f.label}</dt>
                          <dd className="num font-mono text-small font-semibold">{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
