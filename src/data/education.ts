import type { EducationData } from "./types";

export const education: EducationData = {
  school: "École Supérieure en Sciences et Technologies de l'Informatique et du Numérique (ESTIN)",
  shortName: "ESTIN",
  period: "2022 – 2027",
  degree: "Diplôme d'Ingénieur, Artificial Intelligence & Data Science · Constantine, Algeria",
  coursework: [
    "computer networks",
    "operating systems",
    "cybersecurity",
    "distributed systems",
    "databases",
    "algorithms",
  ],
  pfe: "Final-year project (PFE): Fault diagnosis and predictive maintenance of industrial equipment from live SCADA/DCS data (anomaly detection and failure-risk estimation).",
  certifications: [
    {
      issuer: "DataCamp",
      title: "Associate Data Scientist in Python",
      detail: "90 h, Jul 2026",
    },
    {
      issuer: "DataCamp",
      title: "Python Data Fundamentals",
      detail: "28 h, Jun 2026",
    },
  ],
  languages: [
    { name: "Arabic", level: "native" },
    { name: "French", level: "B2 — TCF 484/699" },
    { name: "English", level: "C1 — EF SET" },
  ],
};
