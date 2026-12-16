import type { NavCommand, TerminalEntry } from "./types";

export const profile = {
  name: "Abdelmoudjib Zerrougue",
  monogram: "AZ",
  location: "Constantine, Algeria",
  email: "zerrouguemoudjib@gmail.com",
  github: "https://github.com/Moudjib16",
  linkedin: "https://www.linkedin.com/in/abdelmoudjib-zerrougue-56a1aa260/",
  siteUrl: "https://portfolio-moudjib16.vercel.app",

  identity: {
    greeting: "Welcome to my portfolio",
    cwd: "~/moudjib",
    role: "security & network infrastructure · Constantine, Algeria",
    status: "open to security, infrastructure & systems work",
  },

  heroHeadline: [
    { text: "I'm Abdelmoudjib,", muted: false },
    { text: "an engineer who", muted: true },
    { text: "hardens networks", muted: false },
    { text: "and ships reliable systems.", muted: true },
  ] as const,

  commandPlaceholders: [
    'Try "/projects"',
    'Try "/experience"',
    'Try "/skills"',
    'Try "/contact"',
  ],

  aboutParagraphs: [
    "Final-year AI & Data Science engineering student at ESTIN (Constantine, Algeria, graduating 2027) focused on network defense, Linux service hosting, and software with strict access boundaries.",
    "Hands-on across the stack: deployed and nmap-verified a pfSense UTM firewall stack on a university network, shipped a role-based operative-report portal running on a hospital intranet, and built low-level networking tools in Go alongside audited ML/RL systems.",
  ],

  terminalLines: [
    {
      command: "whoami",
      output: "abdelmoudjib zerrougue · security & systems",
    },
    {
      command: "cat focus.txt",
      output: "network defense, linux infra, tls/pki, go & next.js",
    },
    {
      command: "cat homelab.txt",
      output: "arch linux daily driver · pfsense/vlan lab · picoctf (55 write-ups)",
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
    label: "projects",
    description: "Firewall stack, Go BitTorrent client, RL router, hospital portal",
  },
  {
    id: "labs",
    command: "/labs",
    label: "labs",
    description: "CTF write-ups, offline Android modules, and multi-tenant SaaS",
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
