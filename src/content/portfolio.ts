/**
 * Single source of truth for every word and number on the site.
 *
 * Every metric below was checked against the project's own files
 * (reports/*.json, metrics.json, test counts, package.json) in November 2026.
 * The Astro twin of this site uses a byte-identical copy of this file.
 */

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: "complete" | "in progress";
  summary: string;
  points: string[];
  metrics?: { value: string; label: string }[];
  stack: string[];
  links: Link[];
  note?: string;
};

export type Role = {
  title: string;
  org: string;
  unit?: string;
  place: string;
  period: string;
  points: string[];
  stack: string[];
};

const GH = "https://github.com/Moudjib16";

export const profile = {
  name: "Abdelmoudjib Zerrougue",
  role: "AI & Data Science Engineer",
  location: "Constantine, Algeria",
  intro:
    "Final-year Artificial Intelligence & Data Science engineering student at ESTIN, graduating in 2027.",
  lead: "I build machine-learning models that are evaluated honestly, and the production software around them.",
  about: [
    "I work across the ML lifecycle: data pipelines, training, evaluation and explainability. Then I build the application that puts the model in front of people. Most of that work so far has been in healthcare and computer vision.",
    "My second track is infrastructure and security. During my internships I rebuilt a university firewall with an IDS/IPS stack, hosted services behind TLS, and shipped a role-based portal for a hospital ward that was still writing operative reports on paper.",
    "My final-year project, in progress, is on fault diagnosis and predictive maintenance of industrial assets from real-time SCADA/DCS data.",
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "B2 (TCF 484/699)" },
    { name: "English", level: "B2 (EF SET)" },
  ],
  email: "zerrouguemoudjib@gmail.com",
  /** Shown in the footer; a fixed value keeps the page fully static. */
  year: 2026,
  links: {
    github: GH,
    linkedin: "https://www.linkedin.com/in/abdelmoudjib-zerrougue-56a1aa260/",
  },
} as const;

/** Featured work, AI first. */
export const projects: Project[] = [
  {
    slug: "chest-xray",
    name: "Chest X-ray Pneumonia Classifier",
    tagline: "Computer vision with explainability",
    status: "complete",
    summary:
      "A fine-tuned ResNet18 that classifies paediatric chest X-rays as pneumonia or normal, with Grad-CAM heatmaps showing where the model looked.",
    points: [
      "Found data leakage in the original split: the same patients appeared in train and test. A naive model scored 99.4% on validation but only 73.5% on the test set.",
      "Rebuilt a leak-free split with MD5 de-duplication, patient grouping and perceptual-hash (dHash) grouping of near-duplicates.",
      "Class-weighted training, label smoothing, AdamW with a cosine schedule, threshold calibration, and a Streamlit app for image-by-image review.",
    ],
    metrics: [
      { value: "0.968", label: "ROC-AUC, held-out test" },
      { value: "98.97%", label: "Sensitivity (4 missed of 387)" },
      { value: "618", label: "Test images" },
    ],
    stack: ["PyTorch", "ResNet18", "Grad-CAM", "OpenCV", "Streamlit", "pytest"],
    links: [{ label: "Code", href: `${GH}/chest-xray-pneumonia-cv` }],
    note: "Dataset: Kermany et al. (Kaggle).",
  },
  {
    slug: "heart-disease",
    name: "Heart Disease Prediction",
    tagline: "Explainable clinical risk model",
    status: "complete",
    summary:
      "An end-to-end clinical-risk pipeline on the UCI Heart Disease data (920 patients): cleaning, tuning, threshold selection and per-patient SHAP explanations.",
    points: [
      "Compared Logistic Regression, Random Forest and a tuned XGBoost with cross-validation.",
      "Chose a 0.4 decision threshold so fewer sick patients are missed, and reported the trade-off.",
      "MLflow experiment tracking, a Docker image and a public Streamlit demo with a SHAP waterfall for every prediction.",
    ],
    metrics: [
      { value: "0.951", label: "Recall, held-out test" },
      { value: "0.907", label: "ROC-AUC" },
      { value: "184", label: "Test patients" },
    ],
    stack: ["Python", "XGBoost", "SHAP", "scikit-learn", "MLflow", "Docker", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://heart-disease-prediction-k4mpjl9fct4svfm5ggrpwb.streamlit.app/" },
      { label: "Code", href: `${GH}/Heart-Disease-Prediction` },
    ],
  },
  {
    slug: "supportpilot",
    name: "SupportPilot",
    tagline: "Retrieval-augmented support SaaS",
    status: "in progress",
    summary:
      "A multi-tenant AI customer-support platform. Businesses upload their documents, and an embeddable widget answers customer questions from them.",
    points: [
      "RAG pipeline: documents are chunked, embedded, stored and retrieved from Qdrant, and answers are generated through OpenRouter.",
      "Workspace-scoped accounts with Google OAuth, email verification and invitations, plus Stripe subscriptions with signature-verified webhooks.",
      "Conversation inbox, analytics and an admin panel. 172 passing tests, Docker and CI.",
    ],
    stack: ["Next.js 16", "TypeScript", "MongoDB", "Qdrant", "Gemini", "OpenRouter", "Stripe", "Vitest"],
    links: [{ label: "Code", href: `${GH}/ai-customer-support` }],
    note: "Built with a collaborator, who wrote the first version of the RAG backend.",
  },
  {
    slug: "hospital-portal",
    name: "Operative Report Portal",
    tagline: "Built during my hospital internship",
    status: "complete",
    summary:
      "An internal portal that replaced paper operative reports in the Obstetrics & Gynecology department of a public hospital in Constantine.",
    points: [
      "Patient records, caesarean and scheduled-operation reports, a statistics dashboard and print-ready reports.",
      "Role-based access (ADMIN / DOCTOR), bcrypt password hashing and server-side validation.",
      "Accent-tolerant French full-text search on PostgreSQL, because the hospital's records are written in French.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Auth.js v5"],
    links: [{ label: "Code", href: `${GH}/hospital-labour-portal` }],
  },
  {
    slug: "clinic",
    name: "Clinic Management App",
    tagline: "Full-stack healthcare operations",
    status: "in progress",
    summary:
      "An internal operations app for a multi-clinic practice, from public booking requests to lab results and billing.",
    points: [
      "Patients, appointments with doctor-conflict detection, encounters and vitals, prescriptions and pharmacy stock, invoices and payments, lab orders, and a patient portal.",
      "27 Prisma data models, role-based access, an append-only audit log, and TOTP two-factor authentication.",
      "Server-side Zod validation, a Redis-backed rate limiter, automated tests and CI.",
    ],
    stack: ["Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL", "Redis", "Auth.js", "Zod"],
    links: [{ label: "Code", href: `${GH}/clinic-management-app` }],
  },
  {
    slug: "fi-tri9i",
    name: "Fi Tri9i",
    tagline: "Intercity carpooling for Algeria",
    status: "complete",
    summary:
      "A carpooling platform for Algeria, organised by wilaya. Drivers publish intercity trips and passengers search, book seats and leave reviews.",
    points: [
      "A nine-step publishing wizard with resumable drafts, and reference data for all 58 wilayas.",
      "Seat booking, messaging, notifications, reviews and admin moderation, with Helmet and rate limiting.",
      "Unit and MongoDB integration tests, Docker, and a GitHub Actions CI pipeline.",
    ],
    stack: ["Node.js", "Express", "EJS", "MongoDB", "Mongoose", "Docker", "GitHub Actions"],
    links: [{ label: "Code", href: `${GH}/fi-tri9i` }],
    note: "Started as a 2024 school project and rebuilt in 2026.",
  },
];

/** Systems and security work. */
export const systems: Project[] = [
  {
    slug: "bittorrent",
    name: "BitTorrent Client",
    tagline: "Peer-to-peer file transfer in Go",
    status: "complete",
    summary:
      "A command-line BitTorrent v1 client that downloads single- and multi-file torrents from HTTP trackers.",
    points: [
      "Bencode parsing, the tracker announce and the peer wire protocol (handshake, bitfield, messages).",
      "Pieces are downloaded in parallel, checked against their SHA-1 hashes and written straight to disk. File paths that try to escape the download folder are rejected.",
      "29 tests against a fake peer and a fake tracker.",
    ],
    stack: ["Go", "TCP", "SHA-1", "Bencode"],
    links: [{ label: "Code", href: `${GH}/BitTorrent-client-Go` }],
  },
  {
    slug: "blockchain",
    name: "Blockchain-Js",
    tagline: "A blockchain node from first principles",
    status: "complete",
    summary:
      "A minimal blockchain node with an HTTP API and peer-to-peer sync over WebSockets.",
    points: [
      "SHA-256-linked blocks with validation, and the longest valid chain wins.",
      "Endpoints to mine blocks and add peers; nodes broadcast new blocks to each other.",
    ],
    stack: ["Node.js", "Express 5", "WebSockets"],
    links: [{ label: "Code", href: `${GH}/blockchain-js` }],
    note: "Follows the design of the Naivechain tutorial project.",
  },
  {
    slug: "ctf",
    name: "CTF Write-ups",
    tagline: "Capture-the-flag practice",
    status: "in progress",
    summary:
      "47 picoCTF write-ups across General Skills, AI Foundations, Web Exploitation, Cryptography and Forensics. Also competed in NexTrace CTF 2025 (PWN, reverse engineering, Linux).",
    points: [],
    stack: ["Linux", "Bash", "Python"],
    links: [{ label: "Write-ups", href: `${GH}/PicoCTF-Writeups` }],
  },
];

export const experience: Role[] = [
  {
    title: "Software Engineering Intern",
    org: "EHS Mother & Child Hospital of Sidi Mabrouk",
    unit: "Obstetrics & Gynecology Department",
    place: "Constantine",
    period: "Aug – Sep 2026",
    points: [
      "Built the internal portal that replaced paper operative reports: patient records, caesarean and scheduled-operation reports, a statistics dashboard and printable reports.",
      "Added role-based access control, server-side validation and accent-tolerant French full-text search on PostgreSQL.",
    ],
    stack: ["Next.js 16", "Prisma 7", "PostgreSQL", "Auth.js v5"],
  },
  {
    title: "IT Infrastructure Intern",
    org: "University of Constantine 3 Salah Boubnider",
    unit: "Directorate of Information Systems",
    place: "Constantine",
    period: "Jun – Jul 2026",
    points: [
      "Deployed and hardened a pfSense 2.7 firewall VM with a full UTM stack: pfBlockerNG, Suricata IDS/IPS, a Squid transparent proxy with TLS interception, and ntopng. Each module was validated with controlled test traffic.",
      "Hosted the university's Odoo “Single Window” platform on Ubuntu Server behind an Nginx reverse proxy with automated Let's Encrypt TLS.",
      "Planned the campus IP-camera deployment: PoE cameras, a dedicated video VLAN and NVR centralisation.",
    ],
    stack: ["pfSense", "Suricata", "Squid", "Nginx", "Ubuntu Server", "VLANs"],
  },
  {
    title: "Network Operations Intern",
    org: "Algérie Télécom",
    place: "Constantine",
    period: "Aug 2025",
    points: [
      "Configured and deployed network equipment and supported the technical team on service quality for subscriber connections.",
    ],
    stack: ["Access networks"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Machine learning & AI",
    items: [
      "Python", "PyTorch", "TensorFlow / Keras", "scikit-learn", "XGBoost", "pandas", "NumPy",
      "OpenCV", "SHAP", "Grad-CAM", "MLflow", "RAG & embeddings",
    ],
  },
  {
    group: "Web & software",
    items: [
      "TypeScript", "JavaScript", "React 19", "Next.js 16", "Node.js", "Express", "Prisma", "Auth.js",
      "REST APIs", "Go",
    ],
  },
  {
    group: "Data & infrastructure",
    items: [
      "PostgreSQL", "MongoDB", "Qdrant", "Redis", "SQL", "Docker", "GitHub Actions", "Linux (Ubuntu, Arch)",
      "Nginx",
    ],
  },
  {
    group: "Networks & security",
    items: [
      "pfSense", "Suricata IDS/IPS", "pfBlockerNG", "Squid", "TLS / Let's Encrypt", "VLANs", "TCP/IP",
      "RBAC & JWT auth", "CTF",
    ],
  },
];

/** Section headings and intros. */
export const sections = {
  about: { title: "About" },
  work: {
    title: "Selected work",
    intro:
      "Machine learning first, then the software around it. Model metrics come from held-out test sets, and each one can be checked in the project's repository.",
  },
  systems: {
    title: "Systems and security",
    intro: "Lower-level projects I build to understand how networks, protocols and attacks actually behave.",
  },
  experience: { title: "Experience", intro: "Three internships, each in a working environment with real users." },
  skills: { title: "Skills", intro: "Languages, libraries and tools I work with." },
  contact: {
    title: "Contact",
    intro:
      "I'm open to internships, freelance work and research collaborations in machine learning, software and security. I reply in English, French or Arabic.",
  },
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "systems", label: "Systems" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Hero figure: the real confusion matrix of the chest X-ray model on the
 * held-out test set (chest-xray-pneumonia-cv/reports/test_metrics.json),
 * plus one real test-split example per cell, cropped from the project's own
 * Grad-CAM sanity-check figure (docs/gradcam_examples.png).
 * Rows are the true class, columns the predicted class.
 */
export type Example = {
  cell: readonly [number, number];
  label: string;
  truth: string;
  p: string;
  raw: string;
  cam: string;
};

export const heroFigure = {
  title: "Chest X-ray classifier, 618 held-out test images",
  repo: "Moudjib16/chest-xray-pneumonia-cv",
  source: "https://github.com/Moudjib16/chest-xray-pneumonia-cv",
  classes: ["Normal", "Pneumonia"] as const,
  matrix: [
    [187, 44],
    [4, 383],
  ],
  /** What each cell means, in the same row/column order. */
  kinds: [
    ["Correct: normal", "False alarm"],
    ["Missed case", "Correct: pneumonia"],
  ],
  /** The example shown first: one of the 4 missed pneumonia cases. */
  initial: "fn",
  examples: {
    tn: { cell: [0, 0], label: "Correct: normal", truth: "Actually normal, predicted normal", p: "0.00", raw: "films/xray-tn-raw.webp", cam: "films/xray-tn-cam.webp" },
    fp: { cell: [0, 1], label: "False alarm", truth: "Actually normal, predicted pneumonia", p: "0.97", raw: "films/xray-fp-raw.webp", cam: "films/xray-fp-cam.webp" },
    fn: { cell: [1, 0], label: "Missed case", truth: "Actually pneumonia, predicted normal", p: "0.06", raw: "films/xray-fn-raw.webp", cam: "films/xray-fn-cam.webp" },
    tp: { cell: [1, 1], label: "Correct: pneumonia", truth: "Actually pneumonia, predicted pneumonia", p: "0.56", raw: "films/xray-tp-raw.webp", cam: "films/xray-tp-cam.webp" },
  } as Record<"tn" | "fp" | "fn" | "tp", Example>,
  caption:
    "Of 387 pneumonia cases, the model missed 4. It also flagged 44 of 231 healthy X-rays, a trade-off I report rather than hide. Pick a cell to see a real test image from it, then drag to compare the film with the model's Grad-CAM attention.",
  credit: "X-ray images: Kermany et al., Chest X-Ray Images (Pneumonia), CC BY 4.0.",
};

/** Paper printouts clipped next to a project. */
export const printouts: Record<string, { src: string; alt: string; width: number; height: number; caption: string }> = {
  "heart-disease": {
    src: "films/shap-beeswarm.webp",
    alt: "SHAP beeswarm plot of the heart disease model. Asymptomatic chest pain, ST depression (oldpeak) and exercise-induced angina have the largest impact on predictions.",
    width: 1185,
    height: 1110,
    caption: "SHAP summary on the test set: which features push each prediction up or down.",
  },
};
