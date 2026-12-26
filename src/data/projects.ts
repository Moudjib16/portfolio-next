import type { ProjectItem } from "./types";

const GH = "https://github.com/Moudjib16";

export const projects: ProjectItem[] = [
  {
    id: "university-utm",
    title: "University Firewall & UTM Stack",
    summary:
      "Hardened pfSense 2.7 firewall, Suricata IDS/IPS, TLS-intercepting Squid proxy, and ntopng deployed on a university network.",
    metric: "nmap-verified controls",
    stack: ["pfSense", "Suricata", "Squid", "pfBlockerNG", "ntopng", "nmap"],
    illustration: "university-utm",
    repoNote: "Internal infra · no public repo",
    links: [],
    details: {
      metrics: [
        "nmap-verified controls",
        "WAN IPS + LAN IDS",
        "Internal CA TLS inspection",
      ],
      problem:
        "An unsegmented VM host leaves internal services exposed without perimeter filtering, DNS/IP reputation enforcement, or traffic visibility across WAN and LAN boundaries.",
      whatItDoes: [
        "Segments WAN and LAN interfaces behind a pfSense 2.7 firewall with NAT, DHCP, and explicit default-deny rules.",
        "Enforces DNS and IP blocklists through pfBlockerNG alongside inline Suricata IPS on WAN and passive Suricata IDS on LAN.",
        "Runs Squid as a transparent proxy with TLS interception backed by an internal certificate authority, paired with ntopng flow telemetry.",
      ],
      verification: [
        "Validated firewall and inspection rules with controlled nmap scans and known-signature test traffic.",
        "Documented operational hardening for the university IT team, covering NIC offloading fixes, Suricata rule curation, and safe update sequencing.",
      ],
      techGroups: [
        { group: "Perimeter & Filtering", items: ["pfSense 2.7", "pfBlockerNG", "Default-Deny ACLs", "NAT / DHCP"] },
        { group: "Inspection & Telemetry", items: ["Suricata IPS/IDS", "Squid Transparent Proxy", "Internal CA", "ntopng"] },
        { group: "Verification", items: ["nmap", "Signature Traffic Tests", "Hardening Runbook"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Untrusted Edge",
          nodes: [{ title: "WAN (Untrusted)", detail: "External university uplink" }],
        },
        {
          stage: "02 · Inline Prevention",
          nodes: [{ title: "Suricata IPS", detail: "Inline packet drop on WAN signatures", accent: true }],
        },
        {
          stage: "03 · Core Firewall",
          nodes: [
            { title: "pfSense 2.7", detail: "NAT, default-deny rules, pfBlockerNG DNS/IP lists", accent: true },
          ],
        },
        {
          stage: "04 · TLS Inspection",
          nodes: [{ title: "Squid Proxy", detail: "Transparent intercept via internal CA" }],
        },
        {
          stage: "05 · Internal Segment",
          nodes: [{ title: "LAN", detail: "Suricata IDS alerts + ntopng flow telemetry" }],
        },
      ],
      walkthrough: [
        "Ingress traffic enters from WAN and passes Suricata IPS before hitting pfSense state and pfBlockerNG reputation checks.",
        "Outbound client connections are routed through Squid for TLS inspection under the internal CA, while Suricata IDS and ntopng monitor LAN flows.",
      ],
      decisions: [
        "Disabled hardware NIC offloading features that interfere with Suricata inline packet inspection.",
        "Separated IPS enforcement on WAN from IDS alerting on LAN so internal noise could be tuned without disrupting staff traffic.",
      ],
    },
  },
  {
    id: "gcp-posture-scanner",
    title: "GCP Security Posture Scanner",
    summary:
      "Read-only Go CLI auditing GCP projects across 10 baseline IAM, Storage, VPC firewall, and audit-log rules with offline httptest CI and a free-tier Terraform lab.",
    metric: "10 CIS-style checks · v0.1.0",
    stack: ["Go", "GCP", "Terraform", "IAM", "GitHub Actions"],
    illustration: "gcp-posture-scanner",
    links: [
      { label: "Releases", href: `${GH}/gcp-posture-scanner/releases/latest` },
      { label: "Code", href: `${GH}/gcp-posture-scanner` },
    ],
    details: {
      metrics: [
        "10 read-only GCP checks",
        "86.8% rule test coverage",
        "Free-tier Terraform lab",
      ],
      problem:
        "Cloud misconfigurations such as public buckets, 0.0.0.0/0 SSH/RDP/DB rules, and primitive IAM roles are easy to introduce, while heavy CSPM suites require complex setup just to gate a project in CI.",
      whatItDoes: [
        "Audits a GCP project via read-only REST APIs (cloud-platform.read-only + ADC) across 10 rules covering Cloud Storage, VPC firewalls, IAM primitive roles & key age, Cloud Audit Logs, and the default VPC.",
        "Runs checks concurrently with bounded errgroup parallelism, isolating per-rule 403/disabled-API errors into rule_errors instead of faking a clean scan.",
        "Emits deterministic JSON and self-contained offline HTML reports with CI exit codes (0 clean, 1 findings at/above threshold, 2 runtime error) plus an instant -demo mode.",
      ],
      verification: [
        "Every rule is verified offline against recorded API fixtures using httptest.Server (86.8% coverage in internal/rules, 92.9% in internal/report).",
        "GitHub Actions CI enforces go vet, go test -race -cover, govulncheck, CLI demo smoke test, and terraform fmt/validate.",
        "Includes a zero-VM Terraform lab toggled by a single remediated variable for before/after verification.",
      ],
      techGroups: [
        { group: "Scanner & Concurrency", items: ["Go", "errgroup", "ADC (Read-Only)", "Exit Codes 0/1/2"] },
        { group: "GCP & IaC", items: ["Cloud Storage", "VPC Firewalls", "IAM & Audit Logs", "Terraform"] },
        { group: "Verification & CI", items: ["httptest Fixtures", "go test -race", "govulncheck", "GitHub Actions"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · CLI Gate",
          nodes: [{ title: "cmd/posture", detail: "Flags, Ctrl-C context, exit codes 0/1/2" }],
        },
        {
          stage: "02 · Concurrent Runner",
          nodes: [{ title: "internal/scanner", detail: "Bounded errgroup + per-rule error isolation", accent: true }],
        },
        {
          stage: "03 · Read-Only Checks",
          nodes: [
            { title: "10 Baseline Rules", detail: "GCS, VPC FW, IAM, Audit Logs, Default Net", accent: true },
            { title: "GCP REST Client", detail: "cloud-platform.read-only + ADC" },
          ],
        },
        {
          stage: "04 · Output & Lab",
          nodes: [
            { title: "JSON + Offline HTML", detail: "Deterministic sort & XSS-safe template" },
            { title: "Terraform Lab", detail: "var.remediated before/after toggle" },
          ],
        },
      ],
      walkthrough: [
        "The CLI parses flags and launches all 10 read-only rules through a bounded errgroup worker pool.",
        "Rule findings and isolated API errors are sorted deterministically and rendered to JSON and single-file HTML, returning exit code 1 when findings meet -min-severity.",
      ],
      decisions: [
        "Used google.golang.org/api REST clients over net/http rather than gRPC so every rule tests cleanly offline against httptest.Server.",
        "Separated rule_errors from findings so missing IAM permissions or disabled APIs never look like a clean audit.",
      ],
    },
  },
  {
    id: "netflow-ids-xai",
    title: "NetFlow IDS with SHAP Triage",
    summary:
      "Leakage-free network intrusion detection pipeline enforcing temporal + host-grouped splits, FPR-calibrated SOC cost analysis, and per-alert TreeSHAP HTML/JSON reports.",
    metric: "Recall @ 1% FPR · 16 pytest tests",
    stack: ["Python", "XGBoost", "SHAP", "scikit-learn", "Docker", "pytest"],
    illustration: "netflow-ids-xai",
    links: [{ label: "Code", href: `${GH}/netflow-ids-xai` }],
    details: {
      metrics: [
        "0% host overlap (temporal split)",
        "0.9126 PR-AUC · 61.4% Rec @ 1% FPR",
        "16 pytest suites + CI",
      ],
      problem:
        "Standard IDS benchmarks use random train/test splits that leak identical hosts and attack bursts across splits, while reporting accuracy instead of false-positive rates manageable by a real SOC.",
      whatItDoes: [
        "Deduplicates collector-retry flows, strips IP/port/timestamp shortcuts, and audits naive random splits against strict temporal + host-grouped splits.",
        "Benchmarks Logistic Regression vs. XGBoost on PR-AUC, Recall @ 1% and 0.1% FPR, expected SOC triage cost per 10k flows, and per-attack-family recall (DoS, Recon, BruteForce, Exfiltration).",
        "Computes per-alert TreeSHAP attributions mapped back to concrete network semantics (byte asymmetry, SYN/ACK ratio, packet rate, burst counters) in deterministic JSON and self-contained HTML reports.",
      ],
      verification: [
        "Demonstrates +35.1 percentage points of Recall @ 1% FPR inflation under naive random splits vs. leak-free temporal + host-grouped evaluation.",
        "Calibrates 1% and 0.1% FPR thresholds on a chronological inner validation window before refitting to prevent test leakage.",
        "16 pytest tests verify zero host/time leakage, FPR calibration, SHAP output structure, HTML XSS escaping, and end-to-end CLI workflows.",
      ],
      techGroups: [
        { group: "Data & Leakage Audit", items: ["UNSW-NB15 Loader", "Deduplication", "Temporal + Host Split"] },
        { group: "Modeling & SOC Metrics", items: ["XGBoost", "Logistic Regression", "Recall @ 1% / 0.1% FPR", "SOC Cost Model"] },
        { group: "Explainability & Ops", items: ["TreeSHAP", "Offline HTML/JSON Report", "Docker (Non-Root)", "16 pytest Tests"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Flow Ingestion",
          nodes: [{ title: "NetFlow / UNSW-NB15", detail: "Exact deduplication + IP/port shortcut removal" }],
        },
        {
          stage: "02 · Leakage Audit",
          nodes: [{ title: "Temporal + Host Split", detail: "0% host overlap & max(train_ts) < min(test_ts)", accent: true }],
        },
        {
          stage: "03 · Calibrated Detection",
          nodes: [{ title: "XGBoost vs. LogReg", detail: "Inner-val 1% & 0.1% FPR threshold calibration", accent: true }],
        },
        {
          stage: "04 · SOC Triage",
          nodes: [{ title: "TreeSHAP + HTML/JSON", detail: "Semantic network drivers & cost per 10k flows" }],
        },
      ],
      walkthrough: [
        "Raw flows are deduplicated and stripped of identity shortcuts before partitioning into strictly future, unseen-host test windows.",
        "Threshold calibration runs on an inner chronological slice of training data, and top alerts are explained via TreeSHAP mapped to network telemetry features.",
      ],
      decisions: [
        "Bundled a deterministic 7-day NetFlow generator alongside UNSW-NB15 CSV support so reviewers and CI can verify the full pipeline offline in seconds.",
        "Evaluated Recall at fixed 1% and 0.1% FPR instead of raw accuracy to reflect real SOC alert-fatigue budgets.",
      ],
    },
  },
  {
    id: "bittorrent-go",
    title: "BitTorrent v1 Client in Go",
    summary:
      "From-scratch BitTorrent v1 CLI client (~2,200 LOC) with pipelined TCP downloads, SHA-1 piece integrity verification, and path-traversal guards.",
    metric: "29 offline tests",
    stack: ["Go", "TCP", "SHA-1", "Bencode", "Concurrency"],
    illustration: "bittorrent-go",
    links: [{ label: "Code", href: `${GH}/BitTorrent-client-Go` }],
    details: {
      metrics: [
        "~2,200 LOC in Go",
        "29 offline tests",
        "5 in-flight 16 KiB blocks",
      ],
      problem:
        "Peer-to-peer downloads treat every remote peer and torrent metadata path as untrusted input that can deliver corrupted bytes or attempt directory escapes.",
      whatItDoes: [
        "Parses single- and multi-file .torrent Bencode dictionaries and computes the raw info-dict SHA-1 info_hash.",
        "Announces to HTTP trackers and coordinates concurrent peer workers using a piece work queue.",
        "Pipelining keeps up to 5 block requests (16 KiB each) in flight per peer over TCP.",
      ],
      verification: [
        "Verifies every assembled piece against its expected SHA-1 digest before committing bytes to disk.",
        "Rejects file paths containing traversal escapes (..) and writes via bounded-memory WriteAt offsets.",
        "Covered by 29 offline tests using a fake peer and fake tracker harness.",
      ],
      techGroups: [
        { group: "Protocol & Parsing", items: ["Bencode Parser", "HTTP Tracker Announce", "Peer Wire TCP"] },
        { group: "Concurrency & Storage", items: ["Go Goroutines", "Piece Work Queue", "Bounded WriteAt"] },
        { group: "Integrity & Testing", items: ["SHA-1 Verification", "Path Traversal Guards", "29 Offline Tests"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Metadata",
          nodes: [{ title: ".torrent Bencode Parser", detail: "Info-dict SHA-1 & path validation" }],
        },
        {
          stage: "02 · Discovery",
          nodes: [{ title: "HTTP Tracker Announce", detail: "Peer list & interval polling" }],
        },
        {
          stage: "03 · Scheduling",
          nodes: [{ title: "Piece Manager Queue", detail: "Work distribution & retry queue", accent: true }],
        },
        {
          stage: "04 · Transfer",
          nodes: [{ title: "Concurrent Peer Workers", detail: "5 in-flight 16 KiB TCP blocks", accent: true }],
        },
        {
          stage: "05 · Commit",
          nodes: [{ title: "SHA-1 Verify + WriteAt", detail: "Bounded offset disk write" }],
        },
      ],
      walkthrough: [
        "The parser extracts piece hashes and validates output paths against traversal escapes before any network I/O starts.",
        "Peer workers pull pieces from the manager queue, pipeline 16 KiB block requests, verify SHA-1 digests in memory, and commit offsets with WriteAt.",
      ],
      decisions: [
        "Kept piece assembly and SHA-1 hashing in memory before disk writes so corrupted peer payloads never touch target files.",
        "Built a deterministic fake peer and tracker test harness so all 29 tests execute offline without external swarms.",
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
];
