"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { stack } from "@/data/stack";
import type { StackItem } from "@/data/types";
import { icons } from "@/lib/icons";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

const rows: { items: (StackItem & { group: string })[]; direction: 1 | -1 }[] = [
  { items: [...stack[0].items, ...stack[1].items].map((i, n) => ({ ...i, group: n < stack[0].items.length ? stack[0].title : stack[1].title })), direction: 1 },
  { items: [...stack[2].items, ...stack[3].items].map((i, n) => ({ ...i, group: n < stack[2].items.length ? stack[2].title : stack[3].title })), direction: -1 },
];

function Key({
  item,
  active,
  onShow,
  clone,
}: {
  item: StackItem & { group: string };
  active: boolean;
  onShow: (item: StackItem & { group: string }) => void;
  clone?: boolean;
}) {
  const entry = icons[item.icon];
  const Icon = entry?.Icon;
  // Marks with no brand colour fall back in CSS, so they follow the theme.
  const style = (entry?.colour ? { "--key-colour": entry.colour } : {}) as CSSProperties;
  return (
    <li className="shrink-0">
      <button
        type="button"
        tabIndex={clone ? -1 : 0}
        aria-label={`${item.name}: ${item.role}`}
        data-active={active}
        onPointerEnter={() => onShow(item)}
        onFocus={() => onShow(item)}
        onClick={() => onShow(item)}
        style={style}
        className="keycap flex size-[4.25rem] items-center justify-center text-ink sm:size-[4.75rem]"
      >
        {Icon && <Icon size={30} aria-hidden="true" />}
      </button>
    </li>
  );
}

export default function Stack() {
  const root = useRef<HTMLElement>(null);
  const tweens = useRef<gsap.core.Tween[]>([]);
  const held = useRef({ hover: false, focus: false, user: false });
  const [current, setCurrent] = useState<(StackItem & { group: string }) | null>(rows[0].items[0]);
  const [paused, setPaused] = useState(false);

  const settle = () => {
    const h = held.current;
    const stop = h.hover || h.focus || h.user;
    tweens.current.forEach((t) => gsap.to(t, { timeScale: stop ? 0 : 1, duration: stop ? 0.5 : 0.8, ease: "power2.out", overwrite: true }));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tracks = gsap.utils.toArray<HTMLElement>("[data-track]", root.current);
        tweens.current = tracks.map((track, i) => {
          const dir = rows[i].direction;
          return gsap.fromTo(
            track,
            { xPercent: dir === 1 ? 0 : -50 },
            { xPercent: dir === 1 ? -50 : 0, duration: 60, ease: "none", repeat: -1 },
          );
        });

        // Scrolling pushes the strip faster for a moment, then it eases back.
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const h = held.current;
            if (h.hover || h.focus || h.user) return;
            const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 400);
            tweens.current.forEach((t) => {
              gsap.to(t, {
                timeScale: boost,
                duration: 0.15,
                ease: "power1.out",
                overwrite: true,
                onComplete: settle,
              });
            });
          },
        });

        return () => {
          tweens.current = [];
        };
      });
    },
    { scope: root },
  );

  const toggle = () => {
    held.current.user = !held.current.user;
    setPaused(held.current.user);
    settle();
  };

  return (
    <section ref={root} id="stack" aria-labelledby="stack-title" className="overflow-hidden border-t border-ink">
      <div className="wrap grid grid-cols-12 items-end gap-x-6 gap-y-6 pb-10 pt-16 md:pt-24">
        <div className="col-span-12 lg:col-span-5">
          <h2 id="stack-title" className="heading text-[clamp(2.25rem,4.4vw,3.75rem)]">
            stack
          </h2>
          <p className="mt-5 max-w-[48ch] text-small text-graphite">
            Tools I&apos;ve used on real work. Point at a key, or tab to it, to see where I used it.
          </p>
        </div>
        <div className="col-span-12 flex items-stretch gap-2 lg:col-span-7">
          <p
            className="flex min-h-12 flex-1 items-center gap-3 rounded-[2px] border border-ink bg-sheet px-4 text-small"
            aria-hidden="true"
          >
            {current ? (
              <>
                <span className="tape shrink-0 rounded-[2px] px-1.5 py-0.5 font-mono text-meta font-semibold">{current.name}</span>
                <span className="min-w-0">{current.role}</span>
              </>
            ) : (
              <span className="text-graphite">nothing selected</span>
            )}
          </p>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={paused}
            className="motion-only inline-flex min-h-12 items-center gap-2 rounded-[2px] border border-ink px-4 text-small font-medium transition-colors hover:bg-ink hover:text-film"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? "play" : "pause"}
          </button>
        </div>
      </div>

      <div className="space-y-3 pb-16 md:pb-24" aria-label="Tools">
        {rows.map((row, r) => (
          <div
            key={r}
            className="marquee-row"
            onPointerEnter={() => {
              held.current.hover = true;
              settle();
            }}
            onPointerLeave={() => {
              held.current.hover = false;
              settle();
            }}
            onFocusCapture={() => {
              held.current.focus = true;
              settle();
            }}
            onBlurCapture={() => {
              held.current.focus = false;
              settle();
            }}
          >
            <div data-track className="flex w-max">
              <ul className="flex gap-3 pr-3">
                {row.items.map((item) => (
                  <Key key={item.name} item={item} active={current?.name === item.name} onShow={setCurrent} />
                ))}
              </ul>
              <ul className="marquee-clone flex gap-3 pr-3" aria-hidden="true">
                {row.items.map((item) => (
                  <Key key={item.name} item={item} active={current?.name === item.name} onShow={setCurrent} clone />
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
