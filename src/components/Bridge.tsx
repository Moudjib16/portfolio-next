import { VIEWBOX, bridge } from "@/lib/bridge";

/** The suspension bridge, drawn entirely with strokes so it can animate in. */
export default function Bridge({ className, id }: { className?: string; id: string }) {
  return (
    <svg className={className} viewBox={VIEWBOX} aria-hidden="true" focusable="false" data-bridge-root={id}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="var(--lamp)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--lamp)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="bridge-ground">
        {bridge.cliffs.map((d) => (
          <path key={d} d={d} data-bridge="cliff" />
        ))}
        <path d={bridge.river} data-bridge="river" />
      </g>
      <g className="bridge-steel">
        {bridge.towers.map((d) => (
          <path key={d} d={d} data-bridge="tower" />
        ))}
        {bridge.deck.map((d) => (
          <path key={d} d={d} data-bridge="deck" />
        ))}
        {bridge.cables.map((d) => (
          <path key={d} d={d} data-bridge="cable" className="bridge-cable" />
        ))}
        {bridge.hangers.map((d) => (
          <path key={d} d={d} data-bridge="hanger" className="bridge-hanger" />
        ))}
      </g>
      <g className="bridge-lamps">
        {bridge.lamps.map((l) => (
          <g key={l.cx} data-bridge="lamp">
            <circle cx={l.cx} cy={l.cy} r="14" fill={`url(#${id}-glow)`} className="lamp-glow" />
            <circle cx={l.cx} cy={l.cy} r="2.6" className="lamp-bulb" />
          </g>
        ))}
      </g>
    </svg>
  );
}
