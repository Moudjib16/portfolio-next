"use client";

import { useRef, useState } from "react";
import { LayoutGrid } from "lucide-react";
import { Flip, gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Four windows and the layouts a tiling window manager cycles through. */
const layouts = [
  { name: "master and stack", cols: "1.7fr 1fr", rows: "1fr 1fr 1fr", areas: '"a b" "a c" "a d"' },
  { name: "grid", cols: "1fr 1fr", rows: "1fr 1fr", areas: '"a b" "c d"' },
  { name: "columns", cols: "1fr 1fr 1fr 1fr", rows: "1fr", areas: '"a b c d"' },
  { name: "spiral", cols: "1.6fr 1fr 1fr", rows: "1fr 1fr", areas: '"a b b" "a d c"' },
] as const;

const windows = ["a", "b", "c", "d"] as const;

export default function Tiling() {
  const root = useRef<HTMLDivElement>(null);
  const state = useRef<Flip.FlipState | null>(null);
  const [index, setIndex] = useState(0);
  const layout = layouts[index];

  useGSAP(
    () => {
      const s = state.current;
      if (!s) return;
      state.current = null;
      Flip.from(s, { duration: 0.7, ease: "expo.out", stagger: 0.03 });
    },
    { scope: root, dependencies: [index] },
  );

  const next = () => {
    if (matchMedia(MOTION_OK).matches) {
      state.current = Flip.getState(gsap.utils.toArray<HTMLElement>("[data-window]", root.current));
    }
    setIndex((i) => (i + 1) % layouts.length);
  };

  return (
    <div ref={root}>
      <div className="aspect-[16/10] w-full border border-ink bg-film p-1.5">
        <div
          className="grid size-full gap-1.5"
          style={{ gridTemplateColumns: layout.cols, gridTemplateRows: layout.rows, gridTemplateAreas: layout.areas }}
          aria-hidden="true"
        >
          {windows.map((w, i) => (
            <div key={w} data-window style={{ gridArea: w }} className="flex min-h-0 min-w-0 flex-col border border-ink bg-sheet">
              <span className={`h-2 shrink-0 border-b border-ink ${i === 0 ? "bg-tape" : "bg-rule"}`} />
              <span className="m-1.5 flex flex-col gap-1">
                <span className="h-px w-3/5 bg-graphite/50" />
                <span className="h-px w-2/5 bg-graphite/40" />
                <span className="h-px w-1/2 bg-graphite/30" />
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="font-mono text-meta text-graphite" aria-live="polite">
          layout: {layout.name}
        </p>
        <button
          type="button"
          onClick={next}
          className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-ink px-3 text-small font-medium transition-colors hover:bg-ink hover:text-film"
        >
          <LayoutGrid size={16} aria-hidden="true" />
          re-tile
        </button>
      </div>
    </div>
  );
}
