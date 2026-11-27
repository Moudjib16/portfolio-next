"use client";

import { Fragment, useRef } from "react";
import { networkPath } from "@/data/experience";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Reads a colour token, so the flash follows the current light or dark theme. */
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/**
 * The university deployment as the path traffic takes, WAN to LAN.
 * When it scrolls into view, three packets cross it once and each layer
 * lights as they pass; pointing at it sends them again.
 */
export default function NetworkPath() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const links = q("[data-link]");
        const nodes = q("[data-node]");
        const horizontal = () => matchMedia("(min-width: 768px)").matches;

        const tl = gsap.timeline({ paused: true });
        for (let packet = 0; packet < 3; packet++) {
          const at = packet * 0.55;
          nodes.forEach((node, i) => {
            const t = at + i * 0.42;
            tl.fromTo(
              node,
              { backgroundColor: () => token("--color-sheet"), color: () => token("--color-ink") },
              {
                backgroundColor: () => token("--color-tape"),
                color: () => token("--color-tape-ink"),
                duration: 0.12,
                ease: "none",
                yoyo: true,
                repeat: 1,
              },
              t,
            );
            const link = links[i];
            if (!link) return;
            const dot = link.querySelector("[data-packet]");
            tl.fromTo(
              dot,
              { autoAlpha: 1, left: "0%", top: "0%" },
              {
                left: () => (horizontal() ? "100%" : "0%"),
                top: () => (horizontal() ? "0%" : "100%"),
                duration: 0.3,
                ease: "power1.inOut",
                immediateRender: false,
              },
              t + 0.12,
            ).set(dot, { autoAlpha: 0 }, t + 0.42);
          });
        }

        // Every node rests on its normal colours once the packets are through.
        tl.set(nodes, { clearProps: "backgroundColor,color" });

        const el = root.current;
        if (!el) return;
        // Re-read the colour tokens each run, in case the theme changed.
        const play = () => tl.invalidate().restart();
        ScrollTrigger.create({ trigger: el, start: "top 75%", once: true, onEnter: play });
        el.addEventListener("pointerenter", play);
        return () => el.removeEventListener("pointerenter", play);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mt-7">
      <p className="mb-3 text-small text-graphite">The path traffic takes through it:</p>
      <ol className="flex flex-col md:flex-row md:items-stretch" aria-label="Traffic path, from the internet to the campus network">
        {networkPath.map((node, i) => (
          <Fragment key={node.id}>
            <li
              data-node
              className="flex-1 border border-ink bg-sheet px-3 py-2.5 md:min-w-0"
            >
              <span className="block font-display text-[0.95rem] font-semibold [font-stretch:110%]">{node.label}</span>
              <span className="mt-0.5 block font-mono text-[0.6875rem] leading-snug text-graphite">{node.note}</span>
            </li>
            {i < networkPath.length - 1 && (
              <li
                aria-hidden="true"
                data-link
                className="relative mx-auto h-6 w-px shrink-0 bg-ink md:mx-0 md:my-auto md:h-px md:w-8 lg:w-10"
              >
                <span
                  data-packet
                  className="invisible absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink bg-tape"
                />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
