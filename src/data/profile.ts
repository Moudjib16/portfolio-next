/**
 * Who I am, how to reach me, and the characteristics table in the intro.
 * Facts match CV_Zerrougue_Abdelmoudjib_Security_Cloud.tex and the 2027 CV.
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

  /** Two short paragraphs under the name. */
  intro: [
    "I'm a final-year engineering student at ESTIN in Constantine, Algeria, studying Artificial Intelligence & Data Science. I graduate in 2027.",
    "Last summer I set up the firewall and intrusion detection for a university network. I also build full-stack web apps and train models that I test on data they've never seen.",
  ],

  /** The ruled table beside the name. */
  characteristics: [
    { label: "based in", value: "Constantine, Algeria" },
    { label: "studying", value: "Engineering degree, AI & Data Science, ESTIN" },
    { label: "years", value: "2022 – 2027" },
    { label: "works on", value: "networks and security, machine learning, full-stack web" },
    { label: "next", value: "a Master's in cybersecurity, networks or cloud" },
    { label: "languages", value: "Arabic, French (B2), English (C1)" },
  ],

  /** Files in public/cv. The first one is the primary download. */
  cv: [
    { label: "CV, security & cloud", href: "/cv/zerrougue-cv-security-cloud.pdf" },
    { label: "CV, general", href: "/cv/zerrougue-cv-general.pdf" },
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
