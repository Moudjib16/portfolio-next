/**
 * Who I am, how to reach me, and the characteristics table in the intro.
 * Every fact here is checked against my CV.
 */

const GH = "https://github.com/Moudjib16";

export const profile = {
  name: "Abdelmoudjib Zerrougue",
  first: "Abdelmoudjib",
  last: "Zerrougue",
  initials: "az",
  location: "Constantine, Algeria",
  email: "zerrouguemoudjib@gmail.com",
  github: GH,
  linkedin: "https://www.linkedin.com/in/abdelmoudjib-zerrougue-56a1aa260/",

  /** Crisp positioning line directly under the name. */
  headline: "Security-minded systems & full-stack engineer.",

  /** Two short paragraphs under the headline. */
  intro: [
    "I set up network defenses, ship internal web software, and train ML models tested on data they have never seen. Final-year AI & Data Science engineering student at ESTIN (graduating 2027).",
    "In 2026 I hardened a university pfSense UTM stack with nmap-verified rules and shipped an operative-report portal now running inside a Constantine hospital.",
  ],

  /** The ruled spec table beside the intro (zero overlap with prose above). */
  characteristics: [
    { label: "location", value: "Constantine, Algeria" },
    { label: "education", value: "Diplôme d'Ingénieur, AI & Data Science · ESTIN (2022–2027)" },
    { label: "focus", value: "networks & security, full-stack web, ML/RL, Android" },
    { label: "languages", value: "Arabic (native), French (B2), English (C1)" },
    { label: "availability", value: "Open to 2027 engineering roles & technical collaborations" },
  ],

  /** Four concrete numbers visible immediately above the fold. */
  proof: [
    { value: "3", label: "engineering internships (hospital, university, telecom)" },
    { value: "0.968", label: "chest X-ray ROC-AUC on leak-free test split" },
    { value: "95.8%", label: "RL packet-router win rate across 500 seeds" },
    { value: "332", label: "unit tests in offline-first Sahl Android app" },
  ],

  languages: [
    { name: "Arabic", level: "native" },
    { name: "French", level: "B2, TCF 484/699" },
    { name: "English", level: "C1, EF SET" },
  ],

  /** Fixed so the page stays fully static. */
  year: 2026,
} as const;

export const nav = [
  { id: "work", label: "work" },
  { id: "experience", label: "experience" },
  { id: "stack", label: "stack" },
  { id: "off-the-clock", label: "off the clock" },
  { id: "contact", label: "contact" },
] as const;
