import type { SkillCategory } from "./types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Networking",
    skills: [
      {
        name: "TCP/IP",
        usage: "implemented peer wire framing in the Go BitTorrent client and diagnosed packet flows on pfSense",
      },
      {
        name: "VLANs",
        usage: "designed the dedicated campus IP-camera video VLAN and firewall segmentation at University of Constantine 3",
      },
      {
        name: "Routing & Switching",
        usage: "configured access network equipment and subscriber diagnostics during the Algérie Télécom internship",
      },
      {
        name: "DNS / DHCP / NAT",
        usage: "configured WAN/LAN NAT, DHCP scopes, and DNS blocklists on pfSense 2.7",
      },
      {
        name: "nmap",
        usage: "ran controlled port and service scans to verify pfSense default-deny and Suricata rules",
      },
      {
        name: "PoE",
        usage: "planned campus PoE IP-camera and NVR centralization architecture during University of Constantine 3 internship",
      },
    ],
  },
  {
    category: "Security",
    skills: [
      {
        name: "pfSense",
        usage: "deployed pfSense 2.7 VM with WAN/LAN segmentation and default-deny rules at University of Constantine 3",
      },
      {
        name: "Suricata IDS/IPS",
        usage: "deployed as LAN IDS & WAN IPS during University of Constantine 3 internship",
      },
      {
        name: "Squid TLS Proxy",
        usage: "configured transparent TLS interception backed by an internal CA during University of Constantine 3 internship",
      },
      {
        name: "pfBlockerNG",
        usage: "enforced DNS and IP reputation blocklists on the university pfSense perimeter",
      },
      {
        name: "TLS / PKI",
        usage: "issued internal CA certs for Squid TLS inspection and automated Let's Encrypt TLS on Nginx for Odoo",
      },
      {
        name: "RBAC & JWT",
        usage: "implemented ADMIN / DOCTOR RBAC, bcrypt hashing, and Auth.js v5 JWT sessions in the hospital intranet portal",
      },
      {
        name: "Linux Hardening",
        usage: "documented NIC offloading fixes, update sequencing, and reverse-proxy isolation on Ubuntu Server and Arch Linux",
      },
      {
        name: "CTF (PWN / RE)",
        usage: "solved 55 picoCTF challenges and competed in NexTrace CTF 2025 (PWN, reverse engineering, Linux)",
      },
    ],
  },
  {
    category: "Cloud & Infra",
    skills: [
      {
        name: "Ubuntu Server",
        usage: "hosted the university Odoo \"Single Window\" platform behind Nginx during University of Constantine 3 internship",
      },
      {
        name: "Arch Linux",
        usage: "daily driver OS for terminal-first workflows, networking labs, and systems development",
      },
      {
        name: "Nginx",
        usage: "configured reverse proxy with automated Let's Encrypt TLS for the university Odoo deployment",
      },
      {
        name: "Let's Encrypt",
        usage: "automated TLS certificate issuance and renewal in front of the university Odoo platform",
      },
      {
        name: "Docker",
        usage: "packaged the Heart Disease Prediction app and Fi Tri9i backend services in containers",
      },
      {
        name: "GitHub Actions",
        usage: "automated picoCTF write-up table sync, Sahl signed APK releases, and Fi Tri9i CI checks",
      },
      {
        name: "Vercel",
        usage: "deployed the separate public demo of the hospital operative-report portal",
      },
      {
        name: "Bash",
        usage: "automated CTF exploit workflows, Linux system utilities, and verification scripts",
      },
    ],
  },
  {
    category: "Languages",
    skills: [
      {
        name: "Go",
        usage: "built the ~2,200 LOC BitTorrent v1 CLI client with concurrent peer workers and 29 offline tests",
      },
      {
        name: "Python",
        usage: "built the Packet Router RL simulator/trainer, ML pipelines, and CTF solve scripts",
      },
      {
        name: "TypeScript",
        usage: "built the hospital operative-report portal and SupportPilot multi-tenant SaaS",
      },
      {
        name: "C / C++",
        usage: "applied in ESTIN systems/algorithms coursework and binary/PWN CTF challenges",
      },
      {
        name: "Kotlin",
        usage: "built Sahl offline-first Android app across 10 Gradle feature modules with 332 unit tests",
      },
      {
        name: "SQL",
        usage: "authored PostgreSQL tsvector French full-text search and relational schemas via Prisma",
      },
      {
        name: "Java",
        usage: "used in ESTIN object-oriented and distributed systems coursework",
      },
    ],
  },
  {
    category: "Backend & Data",
    skills: [
      {
        name: "Next.js",
        usage: "shipped the Next.js 16 hospital intranet portal and SupportPilot multi-tenant SaaS",
      },
      {
        name: "Node.js",
        usage: "built Fi Tri9i backend services and Blockchain-Js peer-to-peer WebSocket node",
      },
      {
        name: "PostgreSQL",
        usage: "powered the hospital intranet portal with accent-tolerant French tsvector full-text search",
      },
      {
        name: "Prisma",
        usage: "modeled clinical records and operative reports in Prisma 7 for the hospital intranet portal",
      },
      {
        name: "MongoDB",
        usage: "stored workspace documents and conversations in SupportPilot and trip data in Fi Tri9i",
      },
      {
        name: "Redis",
        usage: "used for rate limiting and session state in full-stack systems projects",
      },
      {
        name: "Auth.js",
        usage: "implemented JWT sessions and RBAC in the hospital operative-report portal",
      },
      {
        name: "Qdrant",
        usage: "indexed workspace-scoped PDF chunks for SupportPilot RAG retrieval",
      },
    ],
  },
  {
    category: "ML & Research",
    skills: [
      {
        name: "PyTorch",
        usage: "trained the MaskablePPO packet-router agent (10M steps) and ResNet18 chest X-ray classifier",
      },
      {
        name: "scikit-learn",
        usage: "benchmarked Logistic Regression, Random Forest, and 5-fold CV in Heart Disease Prediction",
      },
      {
        name: "XGBoost",
        usage: "achieved 0.907 ROC-AUC and 0.951 recall on 184 held-out patients in Heart Disease Prediction",
      },
      {
        name: "SHAP",
        usage: "generated per-patient clinical feature explanations in Heart Disease Prediction",
      },
      {
        name: "MLflow",
        usage: "tracked cross-validation runs and threshold tuning experiments in Heart Disease Prediction",
      },
      {
        name: "Grad-CAM",
        usage: "visualized lung region attributions in the Chest X-ray Classifier Streamlit review app",
      },
    ],
  },
];
