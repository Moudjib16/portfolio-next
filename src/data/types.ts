/** Shared shapes for everything in src/data. Components only read these. */

export type Domain = "security" | "web" | "ml" | "mobile";

export type Link = { label: string; href: string };

/** A figure from the project itself. `count` animates the numeric part. */
export type Figure = {
  value: string;
  label: string;
  count?: { to: number; decimals: number; suffix?: string };
};

export type Project = {
  slug: string;
  name: string;
  domain: Domain;
  status: "complete" | "in progress";
  /** Featured projects render open as flagship case studies; others live in the compact ledger. */
  featured?: boolean;
  /** One line: what it is. */
  what: string;
  /** The engineering, ML or security problem it solves. */
  angle: string;
  points: string[];
  figure?: Figure;
  stack: string[];
  links: Link[];
  image?: { src: string; alt: string; width: number; height: number; credit?: string };
  /** Draws a figure across the open row, e.g. the network path. */
  diagram?: "network-path";
  note?: string;
};

export type TimelineKind = "internship" | "certificate" | "competition";

export type TimelineEntry = {
  kind: TimelineKind;
  /** Shown in mono, left column. */
  period: string;
  title: string;
  org: string;
  unit?: string;
  place?: string;
  points: string[];
  stack?: string[];
  /** Draws the network path figure under this entry. */
  figure?: "network-path";
};

export type StackItem = {
  name: string;
  /** Shown on hover / focus: what I use it for. */
  role: string;
  /** Key into the icon map in src/lib/icons.tsx. */
  icon: string;
};

export type StackGroup = { title: string; items: StackItem[] };

export type OffTheClockCard = {
  id: string;
  title: string;
  body: string[];
  /** Optional chips under the text. */
  tags?: string[];
  /** Picks the drawing on the card: "tiling" is the interactive window-manager demo. */
  visual?: "tiling" | "repair" | "games" | "embedded" | "board";
  /** Optional facts that only render when filled in. */
  facts?: { label: string; value: string }[];
};
