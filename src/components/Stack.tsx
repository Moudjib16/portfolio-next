"use client";

import { useState, type CSSProperties } from "react";
import { stack } from "@/data/stack";
import type { StackItem } from "@/data/types";
import { icons } from "@/lib/icons";

type SelectedItem = StackItem & { group: string };

export default function Stack() {
  const [current, setCurrent] = useState<SelectedItem>({
    ...stack[0].items[0],
    group: stack[0].title,
  });

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-ink">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="stack-title" className="heading text-[clamp(2.25rem,4.4vw,3.75rem)]">
              stack
            </h2>
            <p className="mt-4 max-w-[46ch] text-small text-graphite">
              Tools used across deployed systems, internships, and shipped repos. Select any item to inspect where it ran.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div
              className="flex min-h-14 flex-wrap items-center gap-x-3 gap-y-1.5 border border-ink bg-sheet px-4 py-3 text-small"
              aria-live="polite"
            >
              <span className="tape shrink-0 rounded-[2px] px-2 py-0.5 font-mono text-meta font-semibold">
                {current.name}
              </span>
              <span className="min-w-0 font-medium">{current.role}</span>
              <span className="ml-auto font-mono text-meta text-graphite">{current.group}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((group) => (
            <div key={group.title} className="border-b border-r border-ink bg-sheet p-5">
              <h3 className="border-b border-rule pb-2.5 font-mono text-meta text-graphite">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const entry = icons[item.icon];
                  const Icon = entry?.Icon;
                  const active = current.name === item.name;
                  const style = (entry?.colour ? { "--key-colour": entry.colour } : {}) as CSSProperties;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onPointerEnter={() => setCurrent({ ...item, group: group.title })}
                        onFocus={() => setCurrent({ ...item, group: group.title })}
                        onClick={() => setCurrent({ ...item, group: group.title })}
                        style={style}
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-meta transition-colors duration-150 ${
                          active
                            ? "tape border-ink font-semibold"
                            : "border-rule bg-film text-ink hover:border-ink"
                        }`}
                      >
                        {Icon && (
                          <Icon
                            size={14}
                            aria-hidden="true"
                            style={!active && entry?.colour ? { color: entry.colour } : undefined}
                          />
                        )}
                        <span>{item.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
