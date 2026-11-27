/**
 * Selected work, in the order shown (security and networks first).
 *
 * Every number was checked against the project's own files in November 2026:
 * reports/*.json and metrics.json for the models, test counts, Prisma schema,
 * and the write-up folders in PicoCTF-Writeups.
 */
import type { Domain, Project } from "./types";

const GH = "https://github.com/Moudjib16";

export const domainLabel: Record<Domain, string> = {
  security: "security & systems",
  ml: "ai / ml",
  web: "full-stack",
};

export const projects: Project[] = [
  {
    slug: "ctf",
    name: "CTF write-ups",
    domain: "security",
    status: "in progress",
    what: "My picoCTF write-ups, plus NexTrace CTF 2025, where I played PWN, reverse engineering and Linux challenges.",
    angle:
      "Each write-up records the challenge, what I looked at first, and the exact commands that got to the flag, so I can reuse the method instead of remembering the answer.",
    points: [
      "27 General Skills, 16 AI Foundations, 3 Web Exploitation, 2 Cryptography, 1 Forensics.",
      "Recent ones: rebuilding a password from OSINT details and its SHA-1 hash, piecing a flag together from repeated log fragments, and reversing a chain of Linux text transformations.",
    ],
    figure: { value: "49", label: "picoCTF write-ups", count: { to: 49, decimals: 0 } },
    stack: ["Linux", "Bash", "Python", "nc", "git"],
    links: [{ label: "write-ups", href: `${GH}/PicoCTF-Writeups` }],
  },
  {
    slug: "bittorrent",
    name: "BitTorrent client",
    domain: "security",
    status: "complete",
    what: "A command-line BitTorrent v1 client in Go that downloads single- and multi-file torrents from HTTP trackers.",
    angle:
      "Peers are untrusted, so every piece is checked against its SHA-1 hash before it touches the disk, and any file path that would escape the download folder is rejected.",
    points: [
      "Bencode parsing, tracker announce and the peer wire protocol.",
      "Pieces download in parallel and are written straight to their place on disk.",
    ],
    figure: { value: "29", label: "tests against a fake peer and tracker", count: { to: 29, decimals: 0 } },
    stack: ["Go", "TCP", "SHA-1", "Bencode"],
    links: [{ label: "code", href: `${GH}/BitTorrent-client-Go` }],
  },
  {
    slug: "blockchain",
    name: "Blockchain-Js",
    domain: "security",
    status: "complete",
    what: "A minimal blockchain node with an HTTP API and peer-to-peer sync over WebSockets.",
    angle:
      "I built it to see how separate nodes agree on one history: blocks are SHA-256 linked and validated, and the longest valid chain wins.",
    points: ["Endpoints to mine blocks and add peers; nodes broadcast new blocks to each other."],
    figure: { value: "SHA-256", label: "hash-linked blocks" },
    stack: ["Node.js", "Express 5", "WebSockets"],
    links: [{ label: "code", href: `${GH}/blockchain-js` }],
    note: "Follows the design of the Naivechain tutorial project.",
  },
  {
    slug: "supportpilot",
    name: "SupportPilot",
    domain: "web",
    status: "in progress",
    what: "A multi-tenant support platform: a business uploads its documents, and an embeddable chat widget answers customer questions from them.",
    angle:
      "The hard part is keeping tenants apart. Sessions, exports and deletion are scoped to the signed-in workspace, and Stripe webhooks are only accepted with a valid signature.",
    points: [
      "Retrieval pipeline: documents are chunked, embedded and stored in Qdrant; answers are generated through OpenRouter.",
      "Google OAuth, email verification and invitations, a conversation inbox, analytics and an admin panel.",
    ],
    figure: { value: "172", label: "passing tests", count: { to: 172, decimals: 0 } },
    stack: ["Next.js 16", "TypeScript", "MongoDB", "Qdrant", "OpenRouter", "Stripe", "Vitest"],
    links: [{ label: "code", href: `${GH}/ai-customer-support` }],
  },
  {
    slug: "hospital-portal",
    name: "Operative report portal",
    domain: "web",
    status: "complete",
    what: "The internal portal that replaced paper operative reports in the Obstetrics & Gynecology department of a public hospital in Constantine.",
    angle:
      "Medical records need tight access, so it has two roles (ADMIN and DOCTOR), bcrypt password hashing, JWT sessions, route protection and server-side validation.",
    points: [
      "Patient records, caesarean and scheduled-operation reports, a statistics dashboard and print-ready PDF reports.",
      "Accent-tolerant French full-text search on PostgreSQL tsvector, because the records are written in French.",
      "It runs on the hospital's own server, database included, and can only be reached from inside the hospital network. A separate demo copy runs on Vercel.",
    ],
    figure: { value: "deployed", label: "on the hospital's own network" },
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Auth.js v5"],
    links: [{ label: "code", href: `${GH}/hospital-labour-portal` }],
  },
  {
    slug: "clinic",
    name: "Clinic management app",
    domain: "web",
    status: "in progress",
    what: "An internal app for a practice with several clinics, from a patient asking for an appointment to lab results and the final bill.",
    angle:
      "Health data again, so access is role-based, security-sensitive and clinical actions go to an append-only audit log, sign-in supports TOTP two-factor, and login attempts are throttled per account and per IP through Redis.",
    points: [
      "Patients, appointments with doctor-conflict detection, encounters, prescriptions and pharmacy stock, invoices, lab orders and a patient portal.",
      "Zod validation on the server, automated tests and CI.",
    ],
    figure: { value: "27", label: "Prisma data models", count: { to: 27, decimals: 0 } },
    stack: ["Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL", "Redis", "Auth.js", "Zod"],
    links: [{ label: "code", href: `${GH}/clinic-management-app` }],
  },
  {
    slug: "chest-xray",
    name: "Chest X-ray pneumonia classifier",
    domain: "ml",
    status: "complete",
    what: "A fine-tuned ResNet18 that classifies paediatric chest X-rays as pneumonia or normal, with Grad-CAM heatmaps showing where it looked.",
    angle:
      "The original split leaked: a naive model scored 99.4% on validation but 73.5% on test. I rebuilt it with MD5 de-duplication, patient grouping and perceptual-hash grouping of near-duplicates.",
    points: [
      "98.97% sensitivity on the held-out test set: 4 missed cases out of 387.",
      "Calibrated the decision threshold, and built a Streamlit app to review images one by one.",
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
    slug: "heart-disease",
    name: "Heart disease prediction",
    domain: "ml",
    status: "complete",
    what: "Heart disease prediction on the UCI dataset (920 patients), with a SHAP explanation for every prediction.",
    angle:
      "Missing a sick patient costs more than a false alarm, so I compared Logistic Regression, Random Forest and a tuned XGBoost with cross-validation, then moved the threshold to 0.4 and reported the trade-off.",
    points: [
      "0.907 ROC-AUC on the held-out test set.",
      "MLflow tracking, a Docker image and a public Streamlit demo.",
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
    slug: "fi-tri9i",
    name: "Fi Tri9i",
    domain: "web",
    status: "complete",
    what: "Intercity carpooling for Algeria, organised by wilaya: drivers publish trips, passengers search, book seats and leave reviews.",
    angle:
      "Passwords are hashed with bcrypt, email verification and password reset use hashed, single-use tokens that expire, and Helmet and rate limiting are switched on.",
    points: [
      "A nine-step publishing wizard with resumable drafts; departures stored in the Africa/Algiers timezone.",
      "Unit and MongoDB integration tests, Docker and GitHub Actions CI.",
    ],
    figure: { value: "58", label: "wilayas covered", count: { to: 58, decimals: 0 } },
    stack: ["Node.js", "Express", "EJS", "MongoDB", "Docker", "GitHub Actions"],
    links: [{ label: "code", href: `${GH}/fi-tri9i` }],
    note: "Started as a 2024 school project and rebuilt in 2026.",
  },
];

/** Smaller things, listed in one line under the work. */
export const alsoBuilt = [
  { name: "Maze Solver", what: "six pathfinding algorithms raced on the same maze, in React", href: `${GH}/Maze-Solver` },
  { name: "Brain Rot Tracker", what: "a Manifest V3 extension that counts short-form video time", href: `${GH}/Brain-Rot-Tracker` },
];
