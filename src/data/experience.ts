/**
 * Internships and milestones, newest first, plus education.
 * Dates and details match both CVs and the internship certificates in ../Stage.
 */
import type { TimelineEntry } from "./types";

export const timeline: TimelineEntry[] = [
  {
    kind: "internship",
    period: "Aug – Sep 2026",
    title: "Software engineering intern",
    org: "EHS Mother & Child Hospital of Sidi Mabrouk",
    unit: "Obstetrics & Gynecology department",
    place: "Constantine",
    points: [
      "Built the portal that replaced the department's paper operative reports: patient records, caesarean and scheduled-operation reports, a statistics dashboard and PDF printing.",
      "Role-based access, bcrypt and JWT sessions, server-side validation, and accent-tolerant French full-text search on PostgreSQL. It runs on the hospital's own server and is only reachable from inside the hospital network.",
    ],
    stack: ["Next.js 16", "Prisma 7", "PostgreSQL", "Auth.js v5"],
  },
  {
    kind: "certificate",
    period: "Jul 2026",
    title: "Associate Data Scientist in Python",
    org: "DataCamp",
    points: ["90-hour track."],
  },
  {
    kind: "internship",
    period: "Jun – Jul 2026",
    title: "IT infrastructure intern",
    org: "University of Constantine 3 Salah Boubnider",
    unit: "Directorate of Information Systems",
    place: "Constantine",
    points: [
      "Deployed a pfSense 2.7 firewall VM with WAN/LAN segmentation, NAT, DHCP and default-deny rules, then the full UTM stack: pfBlockerNG DNS/IP reputation, Suricata as IDS on the LAN and IPS on the WAN, a Squid transparent proxy with TLS interception through an internal CA, and ntopng.",
      "Checked each control with controlled nmap scans and known-signature traffic, and documented the hardening steps: NIC offloading, Suricata rule curation, update order.",
      "Hosted the university's Odoo “Single Window” platform on Ubuntu Server behind an Nginx reverse proxy with Let's Encrypt TLS, and planned the campus IP-camera rollout: PoE cameras, a dedicated video VLAN, NVR centralisation.",
    ],
    stack: ["pfSense", "Suricata", "Squid", "ntopng", "Nginx", "Ubuntu Server", "VLANs"],
    figure: "network-path",
  },
  {
    kind: "certificate",
    period: "Jun 2026",
    title: "Python Data Fundamentals",
    org: "DataCamp",
    points: ["28-hour track."],
  },
  {
    kind: "internship",
    period: "Aug 2025",
    title: "Network operations intern",
    org: "Algérie Télécom",
    place: "Constantine",
    points: [
      "Configured and installed access network equipment, and helped the technical team track down connection-quality problems for subscribers.",
    ],
  },
  {
    kind: "competition",
    period: "2025",
    title: "NexTrace CTF 2025",
    org: "Capture the flag",
    points: ["PWN, reverse engineering and Linux challenges."],
  },
];

export const education = {
  school: "École Supérieure en Sciences et Technologies de l'Informatique et du Numérique",
  short: "ESTIN",
  degree: "Engineering degree (Diplôme d'Ingénieur), Artificial Intelligence & Data Science",
  period: "2022 – 2027",
  coursework: [
    "computer networks",
    "operating systems",
    "cybersecurity",
    "distributed systems",
    "databases",
    "algorithms",
  ],
  pfe: "Final-year project: fault diagnosis and predictive maintenance of industrial equipment from live SCADA/DCS data. Anomaly detection, failure-risk estimates and indicators that help plan maintenance.",
};

/** The pfSense deployment, drawn as the path traffic takes. Left to right. */
export const networkPath = [
  { id: "wan", label: "WAN", note: "Suricata IPS" },
  { id: "fw", label: "pfSense 2.7", note: "NAT, default deny, pfBlockerNG" },
  { id: "proxy", label: "Squid", note: "TLS interception, internal CA" },
  { id: "lan", label: "LAN", note: "Suricata IDS, ntopng" },
] as const;
