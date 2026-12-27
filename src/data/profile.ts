import type { NavCommand, TerminalEntry } from "./types";

export const profile = {
  name: "Abdelmoudjib Zerrougue",
  monogram: "AZ",
  location: "Constantine, Algeria",
  email: "zerrouguemoudjib@gmail.com",
  github: "https://github.com/Moudjib16",
  linkedin: "https://www.linkedin.com/in/abdelmoudjib-zerrougue-56a1aa260/",
  siteUrl: "https://portfolio-moudjib16.vercel.app",

  aboutParagraphs: [
    "Final-year AI & Data Science engineering student at ESTIN Béjaïa (based in Constantine, Algeria, graduating 2027) focused on network defense, cloud security, Linux infrastructure, and software with strict access boundaries.",
    "Hands-on across the stack: deployed and nmap-verified a pfSense UTM firewall stack on a university network, built a read-only GCP security posture scanner in Go, engineered a leakage-free NetFlow IDS with SHAP triage, and shipped a role-based hospital intranet portal alongside an offline-first Android app.",
  ],

  aboutParagraphsFr: [
    "Élève-ingénieur en dernière année (IA & Science des Données) à l'ESTIN Béjaïa (basé à Constantine, Algérie, promotion 2027), orienté défense réseau, sécurité cloud, infrastructure Linux et logiciels à contrôle d'accès strict.",
    "Expérience pratique de bout en bout : déploiement et vérification nmap d'une pile pare-feu/UTM pfSense en réseau universitaire, scanner de posture GCP en lecture seule écrit en Go, pipeline IDS NetFlow sans fuite de données avec triage SHAP, portail intranet hospitalier RBAC et application Android hors-ligne.",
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

  contactFr: {
    availability: "Ouvert aux collaborations en sécurité, infrastructure & systèmes",
    headline: "Construisons des systèmes résilients.",
    subtext: "Constantine, Algérie · Sécurité réseau, infrastructure Linux et systèmes en production.",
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
    description: "UTM firewall, GCP posture scanner, NetFlow IDS, and Go BitTorrent",
  },
  {
    id: "labs",
    command: "/labs",
    label: "side-domains",
    description: "Full-stack & mobile shipping, RL defense, and CTF write-ups",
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
