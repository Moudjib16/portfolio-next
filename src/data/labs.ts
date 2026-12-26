import type { AlsoBuiltItem, ProjectItem } from "./types";

const GH = "https://github.com/Moudjib16";

export const labs: ProjectItem[] = [
  {
    id: "hospital-portal",
    title: "Operative Report Portal",
    summary:
      "Production intranet web app for EHS Sidi Mabrouk Hospital replacing paper operative reports with RBAC, PDF export, and accent-tolerant French search.",
    metric: "In active intranet use",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Auth.js v5"],
    illustration: "hospital-portal",
    links: [
      { label: "Live", href: "https://hospital-labour-portal.vercel.app" },
      { label: "Code", href: `${GH}/hospital-labour-portal` },
    ],
    details: {
      metrics: [
        "In active intranet use",
        "ADMIN / DOCTOR RBAC",
        "French tsvector FTS",
      ],
      problem:
        "Paper operative sheets in Obstetrics & Gynecology made patient history lookup slow, risked incomplete records, and provided no department-wide statistics.",
      whatItDoes: [
        "Digitizes patient records, caesarean and scheduled-operation reports, department statistics, and print-ready PDFs.",
        "Enforces role-based access control (ADMIN / DOCTOR) with bcrypt password hashing, JWT sessions via Auth.js v5, and server-side validation.",
        "Supports accent-tolerant French full-text search backed by PostgreSQL tsvector indexes.",
      ],
      verification: [
        "Deployed on the hospital's internal server and PostgreSQL database (LAN-only access).",
        "Maintains a separate public demo deployment on Vercel + Neon.",
      ],
      techGroups: [
        { group: "Application", items: ["Next.js 16", "React 19", "TypeScript", "Server Actions"] },
        { group: "Auth & Validation", items: ["Auth.js v5", "bcrypt", "JWT Sessions", "RBAC"] },
        { group: "Data & Search", items: ["Prisma 7", "PostgreSQL", "tsvector FTS", "Print PDF"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Intranet Access",
          nodes: [{ title: "Hospital LAN Client", detail: "Internal clinical workstations" }],
        },
        {
          stage: "02 · Auth Gate",
          nodes: [{ title: "Auth.js v5", detail: "bcrypt + JWT + ADMIN/DOCTOR RBAC", accent: true }],
        },
        {
          stage: "03 · Mutations",
          nodes: [{ title: "Next.js 16 Server Actions", detail: "Server-side schema validation", accent: true }],
        },
        {
          stage: "04 · Persistence",
          nodes: [{ title: "Prisma 7 + PostgreSQL", detail: "Accent-tolerant French tsvector FTS" }],
        },
        {
          stage: "05 · Output",
          nodes: [{ title: "PDF Export & Stats", detail: "Operative sheets & department metrics" }],
        },
      ],
      walkthrough: [
        "Authenticated clinicians connect over the hospital LAN and pass Auth.js v5 JWT and role checks on every route and Server Action.",
        "Validated records are persisted through Prisma 7 into PostgreSQL with tsvector search indexing, generating print-ready PDF operative reports.",
      ],
      decisions: [
        "Isolated production clinical data to an internal hospital server and LAN-only database, keeping the Vercel + Neon instance strictly as a separate demo.",
        "Used PostgreSQL tsvector with French normalization so accented and unaccented medical queries match reliably.",
      ],
    },
  },
  {
    id: "packet-router-rl",
    title: "Packet Router: Cyber Defense",
    summary:
      "Network-defense routing simulator and MaskablePPO reinforcement learning agent trained over 10M steps to balance server buffers and purge DDoS bursts.",
    metric: "95.8% win rate · 98.5% DDoS blocked",
    stack: ["Python", "PyTorch", "MaskablePPO", "Gymnasium", "pygame", "pytest"],
    illustration: "packet-router-rl",
    links: [{ label: "Code", href: `${GH}/packet-router-rl` }],
    details: {
      metrics: [
        "95.8% win rate (500 seeds)",
        "98.5% DDoS blocked",
        "16 pytest suites",
      ],
      problem:
        "Routing every packet to the fastest server causes buffer bloat collapse, while purging aggressively overheats neighboring routers and drops legitimate traffic.",
      whatItDoes: [
        "Separates a headless Gymnasium simulation engine from the pygame visualization layer.",
        "Trains a weight-sharing MaskablePPO policy over 10M steps with invalid-action masking for cooldown and capacity constraints.",
        "Balances normal packet delivery across server buffers while routing DDoS bursts to the quarantine node.",
      ],
      verification: [
        "Achieves a 95.8% win rate across 500 unseen evaluation seeds (0–499) vs. 34.4% for a rule-based baseline (Mann–Whitney p = 7.5e-60).",
        "Blocks 98.5% of malicious DDoS packets (3.2 leaked per game vs. 9.0) and maintains 6.6/10 average network integrity.",
        "Verified by 16 pytest suites covering mechanics, thermal firewall cooldowns, action masks, and deterministic seeded replay.",
      ],
      techGroups: [
        { group: "RL & Modeling", items: ["PyTorch", "MaskablePPO", "Gymnasium", "Invalid-Action Masking"] },
        { group: "Simulation & UI", items: ["Python", "Headless Engine", "pygame"] },
        { group: "Evaluation", items: ["500 Unseen Seeds", "Mann–Whitney U Test", "16 pytest Suites"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Traffic Ingress",
          nodes: [{ title: "Entry Nodes", detail: "Normal flows + DDoS bursts" }],
        },
        {
          stage: "02 · Switching Fabric",
          nodes: [{ title: "Router Layers", detail: "Thermal cooldowns & link loads" }],
        },
        {
          stage: "03 · Policy Control",
          nodes: [{ title: "MaskablePPO Policy", detail: "Invalid-action mask over 10M steps", accent: true }],
        },
        {
          stage: "04 · Sinks",
          nodes: [
            { title: "Server Buffers", detail: "Balanced normal delivery" },
            { title: "Quarantine Node", detail: "98.5% DDoS purged", accent: true },
          ],
        },
      ],
      walkthrough: [
        "Packets enter through three entry nodes and traverse two router layers subject to thermal cooldown limits.",
        "At each step, invalid actions are masked out before MaskablePPO selects routing or quarantine actions to protect server buffers.",
      ],
      decisions: [
        "Decoupled the simulation state from pygame rendering so 10M training steps and seeded pytest runs execute headlessly.",
        "Enforced hard invalid-action masks rather than soft penalties for router thermal cooldowns.",
      ],
    },
  },
  {
    id: "ctf-writeups",
    title: "picoCTF Write-ups & NexTrace CTF",
    summary:
      "55 structured write-ups across General Skills (27), AI Foundations (16), Cryptography (8), Web Exploitation (3), and Forensics (1), plus NexTrace CTF 2025.",
    metric: "55 write-ups · GitHub Actions",
    stack: ["Linux", "Bash", "Python", "nc", "GitHub Actions"],
    illustration: "ctf-writeups",
    links: [{ label: "Code", href: `${GH}/PicoCTF-Writeups` }],
    details: {
      metrics: [
        "55 picoCTF write-ups",
        "5 challenge categories",
        "NexTrace CTF 2025",
      ],
      problem:
        "Flag-only CTF notes fade quickly without documenting the reconnaissance steps, dead ends, and reproducible commands behind each exploit.",
      whatItDoes: [
        "Organizes 55 picoCTF write-ups across General Skills (27), AI Foundations (16), Cryptography (8), Web Exploitation (3), and Forensics (1).",
        "Maintains an auto-updated progress table in README via GitHub Actions on push.",
        "Documents NexTrace CTF 2025 solutions across PWN, reverse engineering, and Linux challenges.",
      ],
      verification: [
        "Every write-up records initial recon, failed hypotheses, and exact shell/Python commands for reproducible verification.",
        "CI workflow regenerates category counts automatically from repository markdown structure.",
      ],
      techGroups: [
        { group: "Domains", items: ["General Skills (27)", "AI Foundations (16)", "Crypto (8)", "Web (3)", "Forensics (1)"] },
        { group: "Tooling", items: ["Linux", "Bash", "Python", "netcat", "GitHub Actions"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Challenge Recon",
          nodes: [{ title: "Artifact & Service Triage", detail: "Binary, PCAP, web, or cipher inspection" }],
        },
        {
          stage: "02 · Exploitation",
          nodes: [{ title: "Reproducible Scripts", detail: "Bash / Python / nc solve paths", accent: true }],
        },
        {
          stage: "03 · Automation",
          nodes: [{ title: "GitHub Actions Sync", detail: "Auto-updates 55-entry progress table", accent: true }],
        },
      ],
      walkthrough: [
        "Each solved challenge is written up with initial recon commands, false leads, and final payload or decryption script.",
        "On push, GitHub Actions scans category directories and refreshes the root progress summary table.",
      ],
      decisions: [
        "Kept one standalone markdown file per challenge with repeatable CLI steps rather than screenshots alone.",
      ],
    },
  },
  {
    id: "sahl-android",
    title: "Sahl — Offline-First Android",
    summary:
      "10 everyday tools across 10 isolated Gradle feature modules (Room + Hilt), biometric app lock, R8 shrinking, 332 unit tests, and a zero-INTERNET F-Droid flavor.",
    metric: "332 unit tests · v1.4.0",
    stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "WorkManager", "R8"],
    illustration: "sahl-android",
    links: [
      { label: "Releases", href: `${GH}/sahl/releases/latest` },
      { label: "Code", href: `${GH}/sahl` },
    ],
    details: {
      metrics: [
        "10 Gradle feature modules",
        "332 unit tests",
        "Zero-INTERNET F-Droid flavor",
      ],
      problem:
        "Everyday utility apps often bundle intrusive telemetry and network permissions even when every workflow belongs strictly on the user's device.",
      whatItDoes: [
        "Bundles 10 offline tools (tasks, budget, habits, debts, study timer, notes, shopping, subscriptions, counters, countdowns) in Jetpack Compose + Material 3.",
        "Isolates each tool in its own Gradle feature module with a dedicated Room database wired into the app shell via Hilt.",
        "Includes 4 home-screen widgets, biometric app lock, JSON backup/restore, CSV export, and English / French / Arabic RTL support.",
      ],
      verification: [
        "332 unit tests across the 10 feature modules.",
        "Released at v1.4.0 with R8 shrinking, CI-signed GitHub APKs, and an F-Droid build flavor with zero INTERNET permission.",
      ],
      techGroups: [
        { group: "Architecture", items: ["10 Gradle Modules", "Hilt DI", "Room Databases", "WorkManager"] },
        { group: "UI & Privacy", items: ["Jetpack Compose", "Material 3", "Biometric Lock", "RTL (EN/FR/AR)"] },
        { group: "Release & QA", items: ["332 Unit Tests", "R8 Shrinking", "F-Droid Zero-INTERNET"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · App Shell",
          nodes: [{ title: "Compose Shell + Biometric Gate", detail: "Navigation, widgets, EN/FR/AR RTL", accent: true }],
        },
        {
          stage: "02 · Dependency Graph",
          nodes: [{ title: "Hilt Feature Registry", detail: "Decoupled module contracts" }],
        },
        {
          stage: "03 · Isolated Storage",
          nodes: [
            { title: "10 Feature Modules", detail: "Dedicated Room DB per tool", accent: true },
            { title: "F-Droid Build Flavor", detail: "Zero INTERNET permission" },
          ],
        },
      ],
      walkthrough: [
        "The Compose shell authenticates via optional biometric lock and resolves tool entries through Hilt bindings.",
        "Each feature module owns its local Room schema and exports/imports cleanly via JSON backup and CSV without network calls.",
      ],
      decisions: [
        "Enforced module-level Room database separation and a dedicated F-Droid flavor stripped of INTERNET permission at compile time.",
      ],
    },
  },
  {
    id: "supportpilot",
    title: "SupportPilot — Multi-Tenant SaaS",
    summary:
      "Multi-tenant RAG support platform with workspace-scoped isolation, Google OAuth, signature-verified Stripe webhooks, Qdrant retrieval, and 161 Vitest tests.",
    metric: "161 tests · 34 suites",
    stack: ["Next.js 16", "TypeScript", "MongoDB", "Qdrant", "Stripe", "Vitest"],
    illustration: "supportpilot",
    links: [{ label: "Code", href: `${GH}/ai-customer-support` }],
    details: {
      metrics: [
        "161 Vitest tests (34 suites)",
        "Workspace-scoped isolation",
        "Signed Stripe webhooks",
      ],
      problem:
        "Multi-tenant document assistants risk cross-tenant data leakage across vector embeddings, file exports, and unverified billing or messaging webhooks.",
      whatItDoes: [
        "Lets organizations upload PDF documentation, chunk and embed content into Qdrant, and embed a streaming customer support widget.",
        "Scopes workspace sessions, file exports, and vector deletions strictly per organization.",
        "Integrates Google OAuth, signature-verified Stripe billing webhooks, WhatsApp Cloud webhook handling, and an operator inbox via OpenRouter.",
      ],
      verification: [
        "161 passing Vitest tests across 34 suites covering tenant isolation boundaries, webhook verification, and core workflows.",
      ],
      techGroups: [
        { group: "Web & Auth", items: ["Next.js 16", "TypeScript", "Google OAuth", "Workspace RBAC"] },
        { group: "Data & Retrieval", items: ["MongoDB", "Qdrant Vector DB", "OpenRouter Streaming"] },
        { group: "Integrations & QA", items: ["Stripe Webhooks", "WhatsApp Webhook", "161 Vitest Tests"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Ingress & Auth",
          nodes: [
            { title: "Embed Widget / Inbox", detail: "Google OAuth + workspace session" },
            { title: "Webhook Gate", detail: "Stripe signature + WhatsApp verify", accent: true },
          ],
        },
        {
          stage: "02 · Tenant Boundary",
          nodes: [{ title: "Workspace Scope Guard", detail: "Org-scoped reads, exports & deletes", accent: true }],
        },
        {
          stage: "03 · Retrieval & Storage",
          nodes: [
            { title: "Qdrant Vector Store", detail: "Org-filtered PDF chunks" },
            { title: "MongoDB + OpenRouter", detail: "Conversations & streaming RAG" },
          ],
        },
      ],
      walkthrough: [
        "Incoming requests pass either workspace session validation or HMAC/signature webhook checks before reaching business logic.",
        "PDF chunks and deletions in Qdrant are filtered by organization ID so tenants cannot query or remove another workspace's vectors.",
      ],
      decisions: [
        "Co-located tenant-id assertions in shared server guards and tested boundary rejection directly across the 34 Vitest suites.",
      ],
    },
  },
];

export const alsoOnGithub: AlsoBuiltItem[] = [
  {
    name: "Blockchain-Js",
    href: `${GH}/blockchain-js`,
  },
  {
    name: "Chest X-ray Classifier",
    detail: "0.968 ROC-AUC",
    href: `${GH}/chest-xray-pneumonia-cv`,
  },
  {
    name: "Heart Disease Prediction",
    detail: "0.907 ROC-AUC, Docker",
    href: `${GH}/Heart-Disease-Prediction`,
  },
  {
    name: "Fi Tri9i",
    detail: "Docker + GitHub Actions",
    href: `${GH}/fi-tri9i`,
  },
];
