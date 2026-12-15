/**
 * Selected work, in the order shown (security and networks first).
 *
 * Every number was checked against the project's own files in December 2026:
 * reports/*.json, metrics.json, summary.csv, vitest / go / gradle test suites,
 * Prisma schema, and the write-up table in PicoCTF-Writeups.
 */
import type { Domain, Project } from "./types";

const GH = "https://github.com/Moudjib16";

export const domainLabel: Record<Domain, string> = {
  security: "security & systems",
  web: "full-stack",
  ml: "ai / ml",
  mobile: "mobile",
};

export const projects: Project[] = [
  {
    slug: "university-utm",
    name: "University firewall & IDS",
    domain: "security",
    status: "complete",
    featured: true,
    what: "A pfSense firewall, Suricata IDS/IPS, TLS-intercepting proxy, and traffic monitor deployed on the University of Constantine 3 network.",
    angle:
      "Rules are only real when tested. I ran controlled nmap scans and known-signature traffic to verify that WAN/LAN segmentation, Suricata alerts, and Squid TLS interception held under load.",
    points: [
      "WAN/LAN segmentation, NAT, DHCP, default-deny firewall rules, and pfBlockerNG DNS/IP blocklists on pfSense 2.7.",
      "Suricata running as IDS on the LAN and IPS on the WAN, paired with a Squid transparent proxy (internal CA) and ntopng.",
      "Documented NIC offloading fixes, rule curation, and safe update sequencing for handoff to the IT team.",
    ],
    figure: { value: "deployed", label: "on a university network" },
    stack: ["pfSense", "Suricata", "Squid", "pfBlockerNG", "ntopng", "nmap"],
    links: [],
    diagram: "network-path",
    note: "Built during my internship at the university's Directorate of Information Systems (internal infra, no public repo).",
  },
  {
    slug: "hospital-portal",
    name: "Operative report portal",
    domain: "web",
    status: "complete",
    featured: true,
    what: "The internal web app that replaced paper operative reports in the Obstetrics & Gynecology department of EHS Sidi Mabrouk hospital.",
    angle:
      "Medical records sit on the hospital's own LAN with tight access rules: two roles (ADMIN and DOCTOR), bcrypt hashing, JWT sessions, and server-side validation on every action.",
    points: [
      "Replaces paper sheets for caesarean and scheduled-operation reports, patient histories, department statistics, and print-ready PDFs.",
      "Accent-tolerant French full-text search backed by PostgreSQL tsvector so clinicians can search clinical notes naturally.",
      "Runs on the hospital's internal server and database; a separate public demo copy runs on Vercel.",
    ],
    figure: { value: "in use", label: "on the hospital intranet" },
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Auth.js v5"],
    links: [
      { label: "live demo", href: "https://hospital-labour-portal.vercel.app" },
      { label: "code", href: `${GH}/hospital-labour-portal` },
    ],
  },
  {
    slug: "packet-router-rl",
    name: "Packet Router: Cyber Defense",
    domain: "ml",
    status: "complete",
    featured: true,
    what: "A network-defense routing game in pygame with a MaskablePPO agent trained to balance server buffers and purge DDoS bursts.",
    angle:
      "Always routing to the fastest server crashes it via buffer bloat, while purging too often overheats neighbouring routers. We decoupled a headless simulation engine and trained a weight-sharing policy with invalid-action masking over 10M steps.",
    points: [
      "95.8% win rate across 500 unseen evaluation seeds (0–499), compared to 34.4% for a rule-based baseline (Mann–Whitney p = 7.5e-60).",
      "Blocks 98.5% of malicious DDoS packets (3.2 leaked per game vs 9.0) and preserves 6.6/10 average network integrity.",
      "16 pytest suites testing game mechanics, thermal firewall cooldowns, action masks, and deterministic seeded replay.",
    ],
    figure: { value: "95.8%", label: "win rate on 500 unseen seeds", count: { to: 95.8, decimals: 1, suffix: "%" } },
    stack: ["Python", "PyTorch", "MaskablePPO", "Gymnasium", "pygame", "pytest"],
    links: [{ label: "code", href: `${GH}/packet-router-rl` }],
    image: {
      src: "/films/packet-router-game.png",
      alt: "Packet Router: Cyber Defense gameplay showing three entry nodes, two layers of routers, three servers with buffer gauges, and a quarantine node.",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "chest-xray",
    name: "Chest X-ray pneumonia classifier",
    domain: "ml",
    status: "complete",
    featured: true,
    what: "A fine-tuned ResNet18 that classifies paediatric chest X-rays as pneumonia or normal, with Grad-CAM heatmaps showing where it looked.",
    angle:
      "The original Kaggle split leaked: a naive model hit 99.4% validation accuracy but collapsed to 73.5% on test. I rebuilt the split using MD5 deduplication, patient-ID grouping, and 255-bit perceptual hashing.",
    points: [
      "98.97% sensitivity on the 618-image held-out test set (only 4 missed pneumonia cases out of 387).",
      "Calibrated decision threshold and a Streamlit review app showing per-image Grad-CAM overlays.",
    ],
    figure: { value: "0.968", label: "ROC-AUC on 618 held-out images", count: { to: 0.968, decimals: 3 } },
    stack: ["PyTorch", "ResNet18", "Grad-CAM", "OpenCV", "Streamlit", "pytest"],
    links: [{ label: "code", href: `${GH}/chest-xray-pneumonia-cv` }],
    image: {
      src: "/films/xray-tn-cam.webp",
      alt: "A chest X-ray with the model's Grad-CAM heatmap concentrated over the lungs.",
      width: 1185,
      height: 1110,
      credit: "X-ray from Kermany et al., Chest X-Ray Images (Pneumonia), CC BY 4.0.",
    },
  },
  {
    slug: "sahl",
    name: "Sahl",
    domain: "mobile",
    status: "complete",
    featured: true,
    what: "An offline-first Android app bundling ten everyday tools: tasks, budget, habits, debts, study timer, notes, shopping, subscriptions, counters, and countdowns.",
    angle:
      "Each tool lives in an isolated Gradle feature module with its own Room database and registers into the app shell via Hilt, while the F-Droid build compiles with zero INTERNET permission.",
    points: [
      "Jetpack Compose + Material 3 UI with 4 home-screen widgets, biometric app lock, JSON backup/restore, CSV export, and English / French / Arabic RTL.",
      "Released at v1.4.0 with R8 shrinking, CI-signed GitHub APKs, and an F-Droid flavor.",
    ],
    figure: { value: "332", label: "unit tests across 10 feature modules", count: { to: 332, decimals: 0 } },
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Hilt", "Room", "WorkManager", "Gradle"],
    links: [
      { label: "releases", href: `${GH}/sahl/releases/latest` },
      { label: "code", href: `${GH}/sahl` },
    ],
    image: {
      src: "/films/sahl-home.png",
      alt: "Sahl Android home screen showing cards for today's tasks, DZD budget, tally counter, and countdowns.",
      width: 540,
      height: 1150,
    },
  },
  {
    slug: "bittorrent",
    name: "BitTorrent client",
    domain: "security",
    status: "complete",
    what: "A command-line BitTorrent v1 client in Go that downloads single- and multi-file torrents from HTTP trackers.",
    angle:
      "Peers are untrusted input: every downloaded piece is verified against its SHA-1 hash before touching disk, and file paths containing traversal escapes (`..`) are rejected.",
    points: [
      "Raw info-dict SHA-1 hashing, HTTP tracker announce, pipelined peer wire requests, and bounded-memory disk offsets (~2,200 LOC).",
    ],
    figure: { value: "29", label: "offline tests (fake peer & tracker)", count: { to: 29, decimals: 0 } },
    stack: ["Go", "TCP", "SHA-1", "Bencode"],
    links: [{ label: "code", href: `${GH}/BitTorrent-client-Go` }],
  },
  {
    slug: "supportpilot",
    name: "SupportPilot",
    domain: "web",
    status: "in progress",
    what: "A multi-tenant AI support SaaS: businesses upload PDF docs and embed a chat widget that answers customer questions from them.",
    angle:
      "Tenant isolation comes first: workspace sessions, file exports, and vector deletions are scoped per organization, and Stripe billing webhooks require valid signatures.",
    points: [
      "PDFs are chunked, embedded, and indexed in Qdrant; answers stream through OpenRouter alongside Google OAuth, WhatsApp Cloud webhook, and an inbox.",
    ],
    figure: { value: "161", label: "passing tests across 34 suites", count: { to: 161, decimals: 0 } },
    stack: ["Next.js 16", "TypeScript", "MongoDB", "Qdrant", "OpenRouter", "Stripe", "Vitest"],
    links: [{ label: "code", href: `${GH}/ai-customer-support` }],
  },
  {
    slug: "heart-disease",
    name: "Heart disease prediction",
    domain: "ml",
    status: "complete",
    what: "Clinical risk classification on the UCI dataset (920 patients) with per-patient SHAP explanations and a public Streamlit app.",
    angle:
      "Missing a sick patient costs more than a false alarm, so I benchmarked Logistic Regression, Random Forest, and tuned XGBoost via 5-fold CV, then lowered the decision threshold to 0.4.",
    points: [
      "0.951 recall and 0.907 ROC-AUC on 184 held-out patients; tracked with MLflow and packaged in Docker.",
    ],
    figure: { value: "0.951", label: "recall on 184 held-out patients", count: { to: 0.951, decimals: 3 } },
    stack: ["Python", "XGBoost", "SHAP", "scikit-learn", "MLflow", "Docker", "Streamlit"],
    links: [
      { label: "live demo", href: "https://heart-disease-prediction-k4mpjl9fct4svfm5ggrpwb.streamlit.app/" },
      { label: "code", href: `${GH}/Heart-Disease-Prediction` },
    ],
    image: {
      src: "/films/shap-beeswarm.webp",
      alt: "SHAP summary plot: asymptomatic chest pain, ST depression and exercise-induced angina move predictions the most.",
      width: 534,
      height: 460,
    },
  },
  {
    slug: "clinic",
    name: "Clinic management app",
    domain: "web",
    status: "in progress",
    what: "Multi-clinic operations system covering public booking requests, doctor conflict checks, encounters, pharmacy stock, lab orders, and billing.",
    angle:
      "Built around healthcare access control: role-gated modules, TOTP two-factor authentication, Redis login throttling, session revocation via tokenVersion, and an append-only audit log.",
    points: [
      "Server-side Zod validation across every Server Action and route handler, soft patient archiving, and CI verification.",
    ],
    figure: { value: "27", label: "Prisma data models", count: { to: 27, decimals: 0 } },
    stack: ["Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL", "Redis", "Auth.js", "Zod"],
    links: [{ label: "code", href: `${GH}/clinic-management-app` }],
  },
  {
    slug: "ctf",
    name: "CTF write-ups",
    domain: "security",
    status: "in progress",
    what: "NexTrace CTF 2025 (PWN, reverse engineering, Linux) alongside a structured archive of solved picoCTF challenges.",
    angle:
      "Each write-up documents initial recon, dead ends, and exact commands so the debugging method transfers to new targets.",
    points: [
      "55 write-ups across General Skills (27), AI Foundations (16), Cryptography (8), Web Exploitation (3), and Forensics (1).",
    ],
    figure: { value: "55", label: "picoCTF write-ups", count: { to: 55, decimals: 0 } },
    stack: ["Linux", "Bash", "Python", "nc", "git"],
    links: [{ label: "write-ups", href: `${GH}/PicoCTF-Writeups` }],
  },
];

/** Smaller things, listed under selected work. */
export const alsoBuilt = [
  {
    name: "Fi Tri9i",
    what: "intercity carpooling for Algeria across 58 wilayas with a 9-step trip wizard, Express, MongoDB, Docker & CI",
    href: `${GH}/fi-tri9i`,
  },
  {
    name: "Maze Solver",
    what: "six pathfinding algorithms raced on weighted mazes in React",
    href: `${GH}/Maze-Solver`,
    demoHref: "https://ai-assignment-new.vercel.app/",
  },
  {
    name: "Blockchain-Js",
    what: "a minimal blockchain node with peer-to-peer sync over WebSockets, after the Naivechain design",
    href: `${GH}/blockchain-js`,
  },
  {
    name: "Brain Rot Tracker",
    what: "a Manifest V3 Chrome & Firefox extension that counts short-form video time",
    href: `${GH}/Brain-Rot-Tracker`,
  },
];
