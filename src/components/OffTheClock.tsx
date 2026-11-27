"use client";

import { useRef } from "react";
import { offTheClock } from "@/data/offTheClock";
import type { OffTheClockCard } from "@/data/types";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import Tiling from "./Tiling";

function Card({ card, className = "" }: { card: OffTheClockCard; className?: string }) {
  const facts = card.facts?.filter((f) => f.value.trim() !== "") ?? [];
  return (
    <article data-card data-glow className={`flex flex-col gap-8 border border-ink bg-sheet p-6 md:p-8 ${className}`}>
      <div>
        <h3 className="heading text-[clamp(1.5rem,2.4vw,2rem)]">{card.title}</h3>
        <div className="mt-4 max-w-[54ch] space-y-3">
          {card.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {facts.length > 0 && (
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            {facts.map((f) => (
              <div key={f.label} className="flex items-baseline gap-2">
                <dt className="text-small text-graphite">{f.label}</dt>
                <dd className="num font-mono text-small font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {card.tags && card.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
            {card.tags.map((t) => (
              <li key={t} className="rounded-[2px] border border-rule bg-film px-2 py-0.5 font-mono text-meta">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
      {card.visual === "tiling" && (
        <div className="mt-auto">
          <Tiling />
        </div>
      )}
    </article>
  );
}

export default function OffTheClock() {
  const root = useRef<HTMLElement>(null);
  const [lead, ...rest] = offTheClock;

  // Cards open from the top edge, like a sheet pulled down, once.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
        gsap.set(cards, { clipPath: "inset(0% 0% 100% 0%)" });
        ScrollTrigger.batch(cards, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              stagger: 0.1,
              ease: "expo.out",
              clearProps: "clipPath",
            }),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="off-the-clock" aria-labelledby="otc-title" className="border-t border-ink">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 gap-x-6">
          <h2 id="otc-title" className="heading col-span-12 text-[clamp(2.25rem,4.4vw,3.75rem)] lg:col-span-5">
            off the clock
          </h2>
          <p className="col-span-12 mt-5 max-w-[50ch] text-small text-graphite lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end">
            The part of the week that isn&apos;t coursework or an internship.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:items-start">
          {lead && <Card card={lead} className="lg:col-span-7" />}
          <div className="grid gap-4 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.map((card) => (
              <Card key={card.id} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
