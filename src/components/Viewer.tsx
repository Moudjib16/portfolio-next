"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { heroFigure } from "@/content/portfolio";

type Key = keyof typeof heroFigure.examples;

const ORDER: Key[][] = [
  ["tn", "fp"],
  ["fn", "tp"],
];

export default function Viewer() {
  const { title, repo, source, classes, matrix, kinds, examples, caption, credit } = heroFigure;
  const [active, setActive] = useState<Key>(heroFigure.initial as Key);
  const [pos, setPos] = useState(50);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const ex = examples[active];
  const max = Math.max(...matrix.flat());

  const moveTo = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const next = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(100, Math.max(0, Math.round(next))));
  }, []);

  return (
    <div className="viewer clipped">
      <div className="film">
        <p className="edge-print" aria-hidden="true">
          <span>{repo}</span>
          <span>Test split, n = 618</span>
          <span>ResNet18, fine-tuned</span>
        </p>

        <div className="viewer-body">
          <div>
            <div
              ref={stageRef}
              className="stage"
              style={{ "--pos": `${pos}%` } as React.CSSProperties}
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                moveTo(e.clientX);
              }}
              onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
            >
              <Image
                src={`/${ex.raw}`}
                alt={`Chest X-ray from the test split. ${ex.truth}.`}
                fill
                sizes="(min-width: 980px) 640px, 100vw"
                priority
              />
              <Image
                className="stage-cam"
                src={`/${ex.cam}`}
                alt=""
                fill
                sizes="(min-width: 980px) 640px, 100vw"
                priority
              />
              <span className="stage-divider" aria-hidden="true" />

              <p className="corner corner-tl">
                <strong>{ex.label}</strong>
                {ex.truth}
              </p>
              <p className="corner corner-tr">
                p(pneumonia)
                <span className="corner-p" style={{ display: "block" }}>
                  {ex.p}
                </span>
              </p>
              <p className="corner corner-bl" aria-hidden="true">
                Grad-CAM attention
              </p>
              <p className="corner corner-br" aria-hidden="true">
                Original film
              </p>
            </div>

            <label className="wipe">
              <span>Grad-CAM</span>
              <input
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Compare the Grad-CAM attention map with the original film"
              />
              <span>Film</span>
            </label>
          </div>

          <div className="reading">
            <h2>{title}</h2>
            <div className="matrix-grid" role="group" aria-label="Confusion matrix. Choose a cell to view an example.">
              <span />
              {classes.map((c) => (
                <span key={c} className="matrix-axis" aria-hidden="true">
                  Predicted {c.toLowerCase()}
                </span>
              ))}
              {ORDER.map((row, r) => [
                <span key={`axis-${r}`} className="matrix-axis matrix-axis-row" aria-hidden="true">
                  Actually {classes[r].toLowerCase()}
                </span>,
                ...row.map((key, c) => {
                  const count = matrix[r][c];
                  const v = Math.sqrt(count / max);
                  return (
                    <button
                      key={key}
                      type="button"
                      className={v > 0.5 ? "cell is-strong" : "cell"}
                      style={{ "--v": v.toFixed(3) } as React.CSSProperties}
                      aria-pressed={active === key}
                      onClick={() => setActive(key)}
                    >
                      <span className="cell-count">{count}</span>
                      <span className="cell-kind">{kinds[r][c]}</span>
                    </button>
                  );
                }),
              ])}
            </div>
            <p className="reading-caption">
              {caption} <a href={source}>Read the evaluation</a>
            </p>
            <p className="credit">{credit}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
