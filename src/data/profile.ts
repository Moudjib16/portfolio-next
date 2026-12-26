import type { NavCommand, TerminalEntry } from "./types";

export const profile = {
  name: "Abdelmoudjib Zerrougue",
  monogram: "AZ",
  location: "Constantine, Algeria",
  email: "zerrouguemoudjib@gmail.com",
  github: "https://github.com/Moudjib16",
  linkedin: "https://www.linkedin.com/in/abdelmoudjib-zerrougue-56a1aa260/",
  siteUrl: "https://portfolio-moudjib16.vercel.app",

  heroHeadline: [
    { text: "I'm Abdelmoudjib,", muted: false },
    { text: "an engineer who", muted: true },
    { text: "hardens networks", muted: false },
    { text: "and ships reliable systems.", muted: true },
  ] as const,

  aboutParagraphs: [
    "Final-year AI & Data Science engineering student at ESTIN Béjaïa (based in Constantine, Algeria, graduating 2027) focused on network defense, cloud security, Linux infrastructure, and software with strict access boundaries.",
    "Hands-on across the stack: deployed and nmap-verified a pfSense UTM firewall stack on a university network, built a read-only GCP security posture scanner in Go, engineered a leakage-free NetFlow IDS with SHAP triage, and shipped a role-based hospital intranet portal alongside an offline-first Android app.",
  ],

  terminalLines: [
    {
      command: "whoami",
      output: "abdelmoudjib zerrougue · security & systems",
    },
    {
      command: "cat focus.txt",
      output: "network defense, gcp/terraform, linux infra, go & python",
    },
    {
      command: "cat desktop.txt",
      output: "omarchy + hyprland (arch linux) · pfsense/vlan lab · 55 picoctf",
    },
    {
      command: "echo $STATUS",
      output: "building & hardening infrastructure",
    },
  ] satisfies TerminalEntry[],

  contact: {
    availability: "Open to security, infrastructure & systems engineering collaborations",
    headline: "Let's build something resilient.",
    subtext: "Constantine, Algeria · Network security, Linux infrastructure, and production systems.",
  },
} as const;

export const navCommands: NavCommand[] = [
  {
    id: "about",
    command: "/about",
    label: "about",
    description: "Background, focus areas, and zsh environment",
  },
  {
    id: "experience",
    command: "/experience",
    label: "experience",
    description: "University UTM, hospital intranet, and telecom ops",
  },
  {
    id: "projects",
    command: "/projects",
    label: "systems",
    description: "UTM firewall, GCP posture scanner, NetFlow IDS, Go BitTorrent, RL router",
  },
  {
    id: "labs",
    command: "/labs",
    label: "side-domains",
    description: "Full-stack & mobile shipping, CTF write-ups, and applied ML research",
  },
  {
    id: "skills",
    command: "/skills",
    label: "skills",
    description: "Interactive stack matrix mapped to production usage",
  },
  {
    id: "education",
    command: "/education",
    label: "education",
    description: "ESTIN engineering degree, coursework, PFE, and certifications",
  },
  {
    id: "contact",
    command: "/contact",
    label: "contact",
    description: "Direct email, copyable address, GitHub, and LinkedIn",
  },
];
