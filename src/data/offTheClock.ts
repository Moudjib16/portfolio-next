/**
 * The non-work side. Edit freely: each card renders whatever is here.
 * `facts` only show when they are filled in, so leave a value empty to hide it.
 */
import type { OffTheClockCard } from "./types";

export const offTheClock: OffTheClockCard[] = [
  {
    id: "linux",
    title: "arch, btw",
    body: [
      "I use Arch, and I install new distro releases when they come out to see what changed.",
      "Most of the fun is ricing: trying window managers, tuning the terminal, and writing the small scripts that tie it all together. The setup is never finished.",
    ],
    tags: ["Arch Linux", "window managers", "new distro releases", "shell scripts"],
    visual: "tiling",
  },
  {
    id: "repair",
    title: "repairs & custom builds",
    body: [
      "I repair PCs, the software and the hardware, and I put together custom builds.",
      "Same with consoles: repairs and custom builds.",
    ],
    tags: ["PC repair", "custom builds", "consoles"],
    visual: "repair",
  },
  {
    id: "games",
    title: "games",
    body: [
      "Shooters and esports games, story games and indie games.",
      "And anything that is hard on purpose: Soulsborne games and tough platformers.",
    ],
    tags: ["shooters", "esports", "story", "indie", "Soulsborne", "platformers"],
    visual: "games",
  },
  {
    id: "embedded",
    title: "hardware & embedded tinkering",
    body: [
      "I like working out how older consoles were built, on hardware I own: custom dashboards, homebrew setups, NAND backups and low-level system configuration.",
      "It's curiosity about embedded systems and keeping old hardware running, never piracy or getting around DRM.",
    ],
    tags: ["legacy consoles", "custom dashboards", "homebrew", "NAND backups", "embedded systems"],
    visual: "embedded",
  },
  {
    id: "football-chess",
    title: "football & chess",
    body: ["I play football, and I play chess."],
    tags: ["football", "chess"],
    visual: "board",
    // Fill in to show it on the card, e.g. { label: "chess.com rapid", value: "1450" }
    facts: [{ label: "chess elo", value: "" }],
  },
];
