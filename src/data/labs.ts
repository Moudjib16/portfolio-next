import type { AlsoBuiltItem, ProjectItem } from "./types";

const GH = "https://github.com/Moudjib16";

export const labs: ProjectItem[] = [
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
