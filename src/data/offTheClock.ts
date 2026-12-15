/**
 * The non-work side. Edit freely: each card renders whatever is here.
 * The first card is the large one on the left. `facts` only show when they
 * are filled in, so leave a value empty to hide it.
 */
import type { OffTheClockCard } from "./types";

export const offTheClock: OffTheClockCard[] = [
  {
    id: "linux",
    title: "arch, btw",
    body: [
      "Arch is my daily OS. Most of the tinkering goes into window managers, terminal workflows, and small scripts that keep the setup tidy.",
    ],
    visual: "tiling",
  },
  {
    id: "repair",
    title: "hardware repair & embedded tinkering",
    body: [
      "PC software and hardware repair, custom builds, and diagnosing older consoles I own — custom dashboards, homebrew setups, and NAND backups.",
    ],
  },
  {
    id: "games",
    title: "games",
    body: [
      "Shooters, esports, story-driven indies, and games that are hard on purpose (Soulsborne titles and tight platformers).",
    ],
  },
  {
    id: "football-chess",
    title: "football & chess",
    body: ["Five-a-side football when I step away from the desk, and regular chess."],
    // Fill in to show it on the card, e.g. { label: "chess.com rapid", value: "1450" }
    facts: [{ label: "chess elo", value: "" }],
  },
];
