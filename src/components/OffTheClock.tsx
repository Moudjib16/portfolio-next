"use client";

import { useRef } from "react";
import {
  BookOpen,
  CircuitBoard,
  LayoutDashboard,
  Save,
  SlidersHorizontal,
  ChessKnight,
  Cpu,
  Crosshair,
  Gamepad2,
  HardDrive,
  MemoryStick,
  Swords,
  Trophy,
} from "lucide-react";
import { FaFutbol } from "react-icons/fa6";
import { offTheClock } from "@/data/offTheClock";
import type { OffTheClockCard } from "@/data/types";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import Tiling from "./Tiling";

/** Card spans on the 12-column grid, by card id. Any other card takes half the width. */
const spans: Record<string, string> = {
  linux: "md:col-span-2 lg:col-span-7 lg:row-span-2",
  repair: "lg:col-span-5",
  games: "lg:col-span-5",
  embedded: "lg:col-span-6",
  "football-chess": "lg:col-span-6",
};

function Visual({ kind }: { kind: OffTheClockCard["visual"] }) {
  if (kind === "tiling") return <Tiling />;

  if (kind === "repair") {
    const parts = [
      { Icon: Cpu, label: "cpu" },
      { Icon: MemoryStick, label: "memory" },
      { Icon: HardDrive, label: "storage" },
      { Icon: Gamepad2, label: "consoles" },
    ];
    return (
      <ul className="grid grid-cols-4 border-l border-t border-rule">
        {parts.map(({ Icon, label }) => (
          <li key={label} className="flex flex-col items-center gap-2 border-b border-r border-rule py-4">
            <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
            <span className="font-mono text-meta text-graphite">{label}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (kind === "games") {
    const icons = [Crosshair, Trophy, BookOpen, Swords, Gamepad2];
    return (
      <div className="flex gap-2" aria-hidden="true">
        {icons.map((Icon, i) => (
          <span key={i} className="inline-flex size-11 items-center justify-center rounded-[2px] border border-rule">
            <Icon size={20} strokeWidth={1.5} />
          </span>
        ))}
      </div>
    );
  }

  if (kind === "embedded") {
    const parts = [
      { Icon: Save, label: "nand backup" },
      { Icon: CircuitBoard, label: "board" },
      { Icon: SlidersHorizontal, label: "config" },
      { Icon: LayoutDashboard, label: "dashboard" },
    ];
    return (
      <ul className="grid grid-cols-4 border-l border-t border-rule">
        {parts.map(({ Icon, label }) => (
          <li key={label} className="flex flex-col items-center gap-2 border-b border-r border-rule py-4">
            <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
            <span className="font-mono text-meta text-graphite">{label}</span>
          </li>
        ))}
      </ul>
    );
  }

  // One rank of a chessboard, a knight on it, and a football at the end.
  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <div className="grid w-full max-w-md grid-cols-8 border border-ink">
        {Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            className={`flex aspect-square items-center justify-center ${i % 2 ? "bg-ink text-film" : "bg-sheet text-ink"}`}
          >
            {i === 6 && <ChessKnight size={22} strokeWidth={1.6} />}
          </span>
        ))}
      </div>
      <FaFutbol size={34} className="shrink-0" />
    </div>
  );
}

export default function OffTheClock() {
  const root = useRef<HTMLElement>(null);

  // Cards open from the top edge, like a sheet pulled down, once.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
        gsap.set(cards, { clipPath: "inset(0% 0% 100% 0%)" });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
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

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {offTheClock.map((card) => {
            const facts = card.facts?.filter((f) => f.value.trim() !== "") ?? [];
            return (
              <article
                key={card.id}
                data-card
                data-glow
                className={`flex flex-col gap-6 border border-ink bg-sheet p-6 md:p-8 ${spans[card.id] ?? "lg:col-span-6"}`}
              >
                <div>
                  <h3 className="heading text-[clamp(1.5rem,2.4vw,2rem)]">{card.title}</h3>
                  <div className="mt-4 max-w-[52ch] space-y-3">
                    {card.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {facts.length > 0 && (
                    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                      {facts.map((f) => (
                        <div key={f.label} className="flex items-baseline gap-2">
                          <dt className="font-mono text-meta text-graphite">{f.label}</dt>
                          <dd className="num font-mono text-small font-semibold">{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
                    {card.tags.map((t) => (
                      <li key={t} className="rounded-[2px] border border-rule bg-film px-2 py-0.5 font-mono text-meta">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto">
                  <Visual kind={card.visual} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

