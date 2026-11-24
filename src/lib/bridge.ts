/**
 * Geometry for the suspension bridge drawn in the hero and the footer.
 * Pure functions with no framework code, shared by the Next.js and Astro sites.
 *
 * viewBox: 0 0 1200 420. Every element is a stroke so GSAP's DrawSVG can draw it.
 */

export const VIEWBOX = "0 0 1200 420";
const DECK = 250;
const TOWER_TOP = 40;
const TOWER_BASE = 336;
const TOWERS = [330, 870];

type Pt = { x: number; y: number };

/** Quadratic Bézier point. */
function q(p0: Pt, c: Pt, p1: Pt, t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x,
    y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y,
  };
}

/** y on a quadratic curve for a given x (curves here are monotonic in x). */
function yAt(p0: Pt, c: Pt, p1: Pt, x: number): number {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if ((q(p0, c, p1, mid).x - x) * Math.sign(p1.x - p0.x) < 0) lo = mid;
    else hi = mid;
  }
  return q(p0, c, p1, (lo + hi) / 2).y;
}

const r = (n: number) => Math.round(n * 10) / 10;

// Main span: lowest point sits just above the deck.
const MAIN: [Pt, Pt, Pt] = [
  { x: TOWERS[0], y: TOWER_TOP + 4 },
  { x: 600, y: 428 },
  { x: TOWERS[1], y: TOWER_TOP + 4 },
];
// Side spans run from the anchorages up to the tower tops.
const LEFT: [Pt, Pt, Pt] = [{ x: 96, y: DECK + 2 }, { x: 262, y: 226 }, MAIN[0]];
const RIGHT: [Pt, Pt, Pt] = [MAIN[2], { x: 938, y: 226 }, { x: 1104, y: DECK + 2 }];

const path = ([a, c, b]: [Pt, Pt, Pt]) => `M${a.x} ${a.y} Q${c.x} ${c.y} ${b.x} ${b.y}`;

export const bridge = {
  cliffs: [
    "M0 262 H128 L152 298 L140 336 L170 370 L184 420",
    "M1200 262 H1072 L1048 298 L1060 336 L1030 370 L1016 420",
  ],
  river: "M190 404 C 420 390, 780 418, 1010 404",
  /** Drawn from the base up. */
  towers: TOWERS.flatMap((x) => [
    `M${x - 8} ${TOWER_BASE} V${TOWER_TOP}`,
    `M${x + 8} ${TOWER_BASE} V${TOWER_TOP}`,
    `M${x - 8} ${TOWER_TOP + 30} H${x + 8}`,
    `M${x - 8} ${DECK - 40} H${x + 8}`,
  ]),
  cables: [path(LEFT), path(MAIN), path(RIGHT)],
  deck: [`M40 ${DECK} H1160`, `M40 ${DECK + 9} H1160`],
  /** Vertical hangers from the cables down to the deck. */
  hangers: [
    ...range(120, 318, 22).map((x) => ({ x, y: yAt(...LEFT, x) })),
    ...range(352, 850, 22).map((x) => ({ x, y: yAt(...MAIN, x) })),
    ...range(882, 1082, 22).map((x) => ({ x, y: yAt(...RIGHT, x) })),
  ]
    .filter((h) => DECK - h.y > 6)
    .map((h) => `M${h.x} ${r(h.y)} V${DECK}`),
  /** Lamps along the deck. */
  lamps: range(150, 1050, 75).map((x) => ({ cx: x, cy: DECK - 7 })),
};

function range(from: number, to: number, step: number): number[] {
  const out: number[] = [];
  for (let v = from; v <= to; v += step) out.push(v);
  return out;
}
