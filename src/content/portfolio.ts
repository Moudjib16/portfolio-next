/**
 * Single source of truth for every word and number on the site.
 *
 * Every fact below was checked against the project's own files
 * (reports/*.json, metrics.json, test counts, package.json, schema files)
 * in November 2026. The Astro twin of this site uses a byte-identical copy.
 */

export type Area = "web" | "ml" | "net";

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  area: Area;
  tagline: string;
  status: "complete" | "in progress";
  summary: string;
  points: string[];
  /** The figure shown large on the card. `count` is the numeric part to animate. */
  plate: { value: string; label: string; count?: { to: number; decimals: number } };
  metrics?: { value: string; label: string }[];
  stack: string[];
  links: Link[];
  image?: { src: string; alt: string };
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
  first: "Abdelmoudjib",
  last: "Zerrougue",
  role: "Software engineer",
  location: "Constantine, Algeria",
  /** Rotates in the hero, one at a time. */
  builds: ["web applications", "machine-learning models", "secure networks"],
  intro: "Final-year engineering student at ESTIN in Constantine, the city of bridges. Graduating in 2027.",
  lead: "I build software end to end, and I like the parts that connect: the app, the model behind it and the network it runs on.",
  about: [
    "I like owning a problem from end to end. Over the last year that has meant a portal for a hospital ward that still wrote its operative reports on paper, a multi-tenant SaaS, medical-imaging models evaluated on held-out data, and a firewall deployed and hardened for a university network.",
    "I studied Artificial Intelligence & Data Science, but most of what I know comes from shipping: three internships in a hospital, a university IT directorate and a telecom operator, plus projects I build to understand how things work underneath.",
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

/** The three areas of work, each a span of the same bridge. */
export const areas: { key: Area; title: string; text: string; tools: string[] }[] = [
  {
    key: "web",
    title: "Web applications",
    text: "Full-stack products with Next.js, React and Node: authentication, role-based access, relational and document databases, and the tests and CI that keep them working.",
    tools: ["TypeScript", "Next.js", "React", "Node.js", "Prisma", "PostgreSQL", "MongoDB"],
  },
  {
    key: "ml",
    title: "Machine learning",
    text: "Models trained, evaluated on held-out data and explained with Grad-CAM and SHAP, then wrapped in an app someone can actually use. Retrieval-augmented generation over documents.",
    tools: ["Python", "PyTorch", "scikit-learn", "XGBoost", "SHAP", "MLflow", "Qdrant"],
  },
  {
    key: "net",
    title: "Networks and security",
    text: "Firewalls, IDS/IPS, TLS and Linux hosting from my infrastructure internship, protocol-level projects in Go and Node, and capture-the-flag practice.",
    tools: ["pfSense", "Suricata", "Nginx", "Linux", "Go", "Docker", "TCP/IP"],
  },
];

export const areaLabel: Record<Area, string> = {
  web: "Web",
  ml: "Machine learning",
  net: "Networks & security",
};

export const projects: Project[] = [
  {
    slug: "hospital-portal",
    name: "Operative Report Portal",
    area: "web",
    tagline: "Built during my hospital internship",
    status: "complete",
    summary:
      "An internal portal that replaced paper operative reports in the Obstetrics & Gynecology department of a public hospital in Constantine.",
    points: [
      "Patient records, caesarean and scheduled-operation reports, a statistics dashboard and print-ready reports.",
      "Role-based access (ADMIN / DOCTOR), bcrypt password hashing and server-side validation.",
      "Accent-tolerant French full-text search on PostgreSQL, because the hospital's records are written in French.",
    ],
    plate: { value: "Paper to PostgreSQL", label: "Operative reports, digitised" },
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Auth.js v5"],
    links: [{ label: "Code", href: `${GH}/hospital-labour-portal` }],
  },
  {
    slug: "supportpilot",
    name: "SupportPilot",
    area: "web",
    tagline: "AI customer-support SaaS",
    status: "in progress",
    summary:
      "A multi-tenant support platform. Businesses upload their documents, and an embeddable chat widget answers customer questions from them.",
    points: [
      "Retrieval pipeline: documents are chunked, embedded, stored in Qdrant, and answers are generated through OpenRouter.",
      "Workspace-scoped accounts with Google OAuth, email verification and invitations, and Stripe subscriptions with signature-verified webhooks.",
      "Conversation inbox, analytics and an admin panel, with Docker and CI.",
    ],
    plate: { value: "172", label: "Passing tests", count: { to: 172, decimals: 0 } },
    stack: ["Next.js 16", "TypeScript", "MongoDB", "Qdrant", "Gemini", "OpenRouter", "Stripe", "Vitest"],
    links: [{ label: "Code", href: `${GH}/ai-customer-support` }],
    note: "Built with a collaborator, who wrote the first version of the retrieval backend.",
  },
  {
    slug: "chest-xray",
    name: "Chest X-ray Pneumonia Classifier",
    area: "ml",
    tagline: "Computer vision with explainability",
    status: "complete",
    summary:
      "A fine-tuned ResNet18 that classifies paediatric chest X-rays as pneumonia or normal, with Grad-CAM heatmaps showing where the model looked.",
    points: [
      "Found data leakage in the original split: a naive model scored 99.4% on validation but only 73.5% on the test set.",
      "Rebuilt a leak-free split with MD5 de-duplication, patient grouping and perceptual-hash grouping of near-duplicates.",
      "Threshold calibration and a Streamlit app for image-by-image review.",
    ],
    plate: { value: "0.968", label: "ROC-AUC on 618 held-out images", count: { to: 0.968, decimals: 3 } },
    metrics: [{ value: "98.97%", label: "Sensitivity (4 missed of 387)" }],
    stack: ["PyTorch", "ResNet18", "Grad-CAM", "OpenCV", "Streamlit", "pytest"],
    links: [{ label: "Code", href: `${GH}/chest-xray-pneumonia-cv` }],
    image: {
      src: "films/xray-tn-cam.webp",
      alt: "Chest X-ray with the model's Grad-CAM heatmap over the lungs.",
    },
    note: "X-ray image: Kermany et al., Chest X-Ray Images (Pneumonia), CC BY 4.0.",
  },
  {
    slug: "clinic",
    name: "Clinic Management App",
    area: "web",
    tagline: "Full-stack healthcare operations",
    status: "in progress",
    summary:
      "An internal operations app for a multi-clinic practice, from public booking requests to lab results and billing.",
    points: [
      "Patients, appointments with doctor-conflict detection, encounters, prescriptions and pharmacy stock, invoices, lab orders and a patient portal.",
      "Role-based access, an append-only audit log and TOTP two-factor authentication.",
      "Server-side Zod validation, a Redis-backed rate limiter, automated tests and CI.",
    ],
    plate: { value: "27", label: "Prisma data models", count: { to: 27, decimals: 0 } },
    stack: ["Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL", "Redis", "Auth.js", "Zod"],
    links: [{ label: "Code", href: `${GH}/clinic-management-app` }],
  },
  {
    slug: "heart-disease",
    name: "Heart Disease Prediction",
    area: "ml",
    tagline: "Explainable clinical risk model",
    status: "complete",
    summary:
      "An end-to-end clinical-risk pipeline on the UCI Heart Disease data (920 patients): cleaning, tuning, threshold selection and per-patient SHAP explanations.",
    points: [
      "Compared Logistic Regression, Random Forest and a tuned XGBoost with cross-validation.",
      "Chose a 0.4 decision threshold so fewer sick patients are missed, and reported the trade-off.",
      "MLflow tracking, a Docker image and a public Streamlit demo.",
    ],
    plate: { value: "0.951", label: "Recall on 184 held-out patients", count: { to: 0.951, decimals: 3 } },
    metrics: [{ value: "0.907", label: "ROC-AUC" }],
    stack: ["Python", "XGBoost", "SHAP", "scikit-learn", "MLflow", "Docker", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://heart-disease-prediction-k4mpjl9fct4svfm5ggrpwb.streamlit.app/" },
      { label: "Code", href: `${GH}/Heart-Disease-Prediction` },
    ],
    image: {
      src: "films/shap-beeswarm.webp",
      alt: "SHAP summary plot: asymptomatic chest pain, ST depression and exercise-induced angina have the largest effect on predictions.",
    },
  },
  {
    slug: "fi-tri9i",
    name: "Fi Tri9i",
    area: "web",
    tagline: "Intercity carpooling for Algeria",
    status: "complete",
    summary:
      "A carpooling platform organised by wilaya. Drivers publish intercity trips and passengers search, book seats and leave reviews.",
    points: [
      "A nine-step publishing wizard with resumable drafts.",
      "Seat booking, messaging, notifications, reviews and admin moderation, with Helmet and rate limiting.",
      "Unit and MongoDB integration tests, Docker and GitHub Actions CI.",
    ],
    plate: { value: "58", label: "Wilayas covered", count: { to: 58, decimals: 0 } },
    stack: ["Node.js", "Express", "EJS", "MongoDB", "Mongoose", "Docker", "GitHub Actions"],
    links: [{ label: "Code", href: `${GH}/fi-tri9i` }],
    note: "Started as a 2024 school project and rebuilt in 2026.",
  },
  {
    slug: "bittorrent",
    name: "BitTorrent Client",
    area: "net",
    tagline: "Peer-to-peer file transfer in Go",
    status: "complete",
    summary: "A command-line BitTorrent v1 client that downloads single- and multi-file torrents from HTTP trackers.",
    points: [
      "Bencode parsing, tracker announce and the peer wire protocol.",
      "Parallel piece downloads verified against SHA-1 hashes and written straight to disk; paths that escape the download folder are rejected.",
    ],
    plate: { value: "29", label: "Tests against a fake peer and tracker", count: { to: 29, decimals: 0 } },
    stack: ["Go", "TCP", "SHA-1", "Bencode"],
    links: [{ label: "Code", href: `${GH}/BitTorrent-client-Go` }],
  },
  {
    slug: "blockchain",
    name: "Blockchain-Js",
    area: "net",
    tagline: "A blockchain node from first principles",
    status: "complete",
    summary: "A minimal blockchain node with an HTTP API and peer-to-peer sync over WebSockets.",
    points: [
      "SHA-256-linked blocks with validation; the longest valid chain wins.",
      "Endpoints to mine blocks and add peers; nodes broadcast new blocks to each other.",
    ],
    plate: { value: "SHA-256", label: "Hash-linked blocks" },
    stack: ["Node.js", "Express 5", "WebSockets"],
    links: [{ label: "Code", href: `${GH}/blockchain-js` }],
    note: "Follows the design of the Naivechain tutorial project.",
  },
  {
    slug: "ctf",
    name: "CTF Write-ups",
    area: "net",
    tagline: "Capture-the-flag practice",
    status: "in progress",
    summary:
      "picoCTF write-ups across General Skills, AI Foundations, Web Exploitation, Cryptography and Forensics. Also competed in NexTrace CTF 2025 (PWN, reverse engineering, Linux).",
    points: [],
    plate: { value: "47", label: "picoCTF write-ups", count: { to: 47, decimals: 0 } },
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
    stack: [],
  },
];

/** Two marquee rows. */
export const skills: string[][] = [
  [
    "TypeScript", "JavaScript", "React 19", "Next.js 16", "Node.js", "Express", "Prisma", "Auth.js", "PostgreSQL",
    "MongoDB", "Redis", "REST APIs", "Python", "PyTorch", "TensorFlow / Keras", "scikit-learn", "XGBoost", "pandas",
    "NumPy", "OpenCV", "SHAP", "MLflow", "Qdrant",
  ],
  [
    "pfSense", "Suricata IDS/IPS", "pfBlockerNG", "Squid", "Nginx", "TLS / Let's Encrypt", "VLANs", "TCP/IP",
    "Docker", "GitHub Actions", "Linux (Ubuntu, Arch)", "Bash", "Go", "C", "C++", "Java", "SQL", "Git",
  ],
];

/** Section headings and intros. */
export const sections = {
  about: { title: "About" },
  areas: { title: "Three spans, one bridge" },
  work: {
    title: "Selected work",
    intro:
      "Nine projects across the three areas. Model metrics come from held-out test sets and can be checked in each repository.",
  },
  experience: { title: "Experience", intro: "Three internships, each in a working environment." },
  skills: { title: "Tools I work with" },
  contact: {
    title: "Let's build something",
    intro:
      "I'm open to internships, freelance work and collaborations in web development, machine learning and networks. I reply in English, French or Arabic.",
  },
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "areas", label: "Areas" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
