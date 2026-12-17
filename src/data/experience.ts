import type { ExperienceItem, HighlightMetric } from "./types";

export const highlightMetrics: HighlightMetric[] = [
  {
    label: "Hospital operative reports",
    before: "paper forms",
    after: "intranet RBAC portal",
  },
  {
    label: "University perimeter stack",
    before: "unsegmented VM",
    after: "pfSense UTM + Suricata IPS",
  },
];

export const experiences: ExperienceItem[] = [
  {
    title: "Software Engineering Intern",
    period: "Aug 2026 – Sep 2026",
    organization: "EHS Mother & Child Hospital of Sidi Mabrouk — Obstetrics & Gynecology Dept.",
    location: "Constantine",
    bullets: [
      "Built and deployed the internal web portal replacing paper operative reports (patient records, caesarean and scheduled-operation reports, statistics dashboard, print-ready PDFs) — detailed under Hospital Operative-Report Portal in Systems & Security.",
      "Implemented role-based access control (ADMIN / DOCTOR), bcrypt password hashing, JWT sessions via Auth.js v5, server-side validation, and accent-tolerant French full-text search on PostgreSQL tsvector.",
      "Deployed on the hospital's internal server and database (LAN-only), with a separate public demo on Vercel + Neon.",
    ],
    stack: ["Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL", "Auth.js v5", "RBAC"],
  },
  {
    title: "IT Infrastructure Intern",
    period: "Jun 2026 – Jul 2026",
    organization: "University of Constantine 3 Salah Boubnider — Directorate of Information Systems",
    location: "Constantine",
    bullets: [
      "Deployed a pfSense 2.7 firewall VM with WAN/LAN segmentation, NAT, DHCP, default-deny rules, and a full UTM stack: pfBlockerNG DNS/IP blocklists, Suricata (IDS on LAN, IPS on WAN), Squid transparent proxy with TLS interception via an internal CA, and ntopng — detailed under University Firewall & UTM Stack in Systems & Security.",
      "Validated every control using controlled nmap scans and known-signature traffic; documented hardening steps (NIC offloading fixes, Suricata rule curation, safe update sequencing).",
      "Hosted the university's Odoo \"Single Window\" platform on Ubuntu Server behind an Nginx reverse proxy with automated Let's Encrypt TLS; planned the campus IP-camera rollout (PoE cameras, dedicated video VLAN, NVR centralization, firewall rules).",
    ],
    stack: [
      "pfSense",
      "Suricata",
      "Squid",
      "pfBlockerNG",
      "ntopng",
      "Nginx",
      "Ubuntu Server",
      "VLANs",
      "nmap",
    ],
  },
  {
    title: "Network Operations Intern",
    period: "Aug 2025",
    organization: "Algérie Télécom",
    location: "Constantine",
    bullets: [
      "Configured and installed access network equipment and supported the technical team on subscriber connection-quality diagnostics.",
    ],
    stack: ["Access Networks", "Routing & Switching", "Diagnostics"],
  },
];
