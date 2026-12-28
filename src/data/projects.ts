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
    id: "raft-kv-k8s",
    title: "Raft Distributed KV Store on Kubernetes",
    summary:
      "Fault-tolerant key-value store in Go (zero runtime deps) implementing Raft consensus, CRC32 WAL persistence, hardened Kubernetes StatefulSet + NetworkPolicy, and automated failover benchmarks.",
    metric: "425.7ms failover · 0 lost writes",
    stack: ["Go", "Raft", "Kubernetes", "Prometheus", "Docker", "WAL"],
    illustration: "raft-kv-k8s",
    links: [
      { label: "Releases", href: `${GH}/raft-kv-k8s/releases/latest` },
      { label: "Code", href: `${GH}/raft-kv-k8s` },
    ],
    details: {
      metrics: [
        "425.7ms leader-kill failover",
        "1,370/1,370 writes verified (0 lost)",
        "4,563 ops/s linearizable GETs",
      ],
      problem:
        "Distributed state machines must survive sudden node crashes and network partitions without losing acknowledged writes or serving stale reads, while keeping peer consensus traffic isolated from untrusted callers.",
      whatItDoes: [
        "Implements Raft leader election, randomized timeouts, term fencing, AppendEntries replication with ConflictTerm/ConflictIndex fast backtracking, and quorum ReadIndex linearizable reads.",
        "Persists hard state and log entries in an append-only IEEE CRC32-framed WAL with fsync, recovering cleanly from torn tail writes while failing closed on mid-file corruption.",
        "Exposes GET/PUT/DELETE /kv/{key} with transparent follower-to-leader forwarding, /healthz, /readyz, /status, and Prometheus /metrics, packaged as a non-root distroless Kubernetes StatefulSet with PDB and peer-only NetworkPolicy.",
      ],
      verification: [
        "Deterministic in-memory network simulator tests leader election, split votes, minority partitions, packet loss (15% drop), and crash/restart catch-up (82.0% coverage in internal/raft, 78.2% in internal/storage).",
        "Live 3-node fsync-WAL benchmarks measured 549–582 PUT/s, 4,563 linearizable GET/s (4.14ms p99 at c=8), and 18,162 stale GET/s.",
        "Killing the active leader mid-stream via raftbench verified automatic re-election in 425.7ms with 1,370/1,370 acknowledged writes surviving intact.",
      ],
      techGroups: [
        { group: "Consensus & Storage", items: ["Raft Protocol", "ReadIndex Linearizable Reads", "CRC32 WAL + fsync", "Deterministic Simulator"] },
        { group: "Kubernetes & Security", items: ["StatefulSet + Headless DNS", "Peer-Only NetworkPolicy", "PodDisruptionBudget", "Distroless Non-Root"] },
        { group: "Observability & Bench", items: ["Prometheus /metrics", "raftbench CLI", "Leader-Kill Chaos Scripts", "GitHub Actions CI"] },
      ],
    },
    architecture: {
      stages: [
        {
          stage: "01 · Client Access",
          nodes: [{ title: "raftkv-client Service", detail: "HTTP :8080 GET/PUT/DELETE + follower forwarding" }],
        },
        {
          stage: "02 · Consensus Core",
          nodes: [
            { title: "Raft Leader & Followers", detail: "Election, AppendEntries backtracking, ReadIndex", accent: true },
            { title: "Peer RPC (:7000)", detail: "Isolated via K8s NetworkPolicy (app=raftkv)" },
          ],
        },
        {
          stage: "03 · Durable Log",
          nodes: [{ title: "CRC32 WAL (/data PVC)", detail: "fsync append-only frames + torn-tail recovery", accent: true }],
        },
        {
          stage: "04 · Telemetry & Chaos",
          nodes: [
            { title: "Prometheus /metrics", detail: "Term, role, commit/applied index, latency histogram" },
            { title: "raftbench Verifier", detail: "p50/p95/p99 load + leader-kill zero-loss check" },
          ],
        },
      ],
      walkthrough: [
        "Client writes hitting any pod are forwarded to the active leader, durably appended to the CRC32 WAL, replicated to a majority over :7000, and applied to the KV state machine.",
        "During a leader crash, surviving pods elect a new leader within the 250-500ms election window while PodDisruptionBudget and NetworkPolicy preserve quorum and peer isolation.",
      ],
      decisions: [
        "Built with zero external Go runtime dependencies (pure stdlib) so the distroless image stays minimal and deterministic simulator tests run in ~3 seconds.",
        "Used ReadIndex quorum heartbeats for default GETs rather than writing read entries to the log, while exposing ?stale=true to quantify the exact cost of linearizability.",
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
];
