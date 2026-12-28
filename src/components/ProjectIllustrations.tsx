import type { IllustrationKey } from "@/data/types";

interface ProjectIllustrationProps {
  kind: IllustrationKey;
  className?: string;
}

export default function ProjectIllustration({ kind, className = "" }: ProjectIllustrationProps) {
  switch (kind) {
    case "university-utm":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <g stroke="var(--border)" strokeWidth="1" opacity="0.65">
            <line x1="0" y1="90" x2="640" y2="90" />
            <line x1="0" y1="180" x2="640" y2="180" />
            <line x1="0" y1="270" x2="640" y2="270" />
            <line x1="160" y1="0" x2="160" y2="360" />
            <line x1="320" y1="0" x2="320" y2="360" />
            <line x1="480" y1="0" x2="480" y2="360" />
          </g>

          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--primary)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            perimeter_pipeline :: wan -&gt; ips -&gt; pfsense -&gt; squid_ca -&gt; lan
          </text>
          <text x="530" y="44" fill="var(--status-live)" fontSize="11" fontFamily="monospace">
            nmap PASS
          </text>

          <rect x="34" y="132" width="102" height="96" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="85" y="164" textAnchor="middle" fill="var(--foreground)" fontSize="13" fontWeight="700" fontFamily="monospace">
            WAN
          </text>
          <text x="85" y="186" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Untrusted
          </text>
          <rect x="49" y="198" width="72" height="18" rx="4" fill="var(--secondary)" />
          <text x="85" y="210" textAnchor="middle" fill="var(--primary)" fontSize="9.5" fontFamily="monospace">
            Suricata IPS
          </text>

          <path d="M136 180 H168" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="168,175 176,180 168,185" fill="var(--primary)" />

          <rect x="176" y="114" width="144" height="132" rx="8" fill="var(--muted)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="248" y="144" textAnchor="middle" fill="var(--foreground)" fontSize="13" fontWeight="700" fontFamily="monospace">
            pfSense 2.7
          </text>
          <text x="248" y="166" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            NAT · DHCP · ACL
          </text>
          <rect x="192" y="180" width="112" height="20" rx="4" fill="var(--secondary)" stroke="var(--border)" />
          <text x="248" y="194" textAnchor="middle" fill="var(--foreground)" fontSize="10" fontFamily="monospace">
            default-deny
          </text>
          <rect x="192" y="208" width="112" height="20" rx="4" fill="var(--secondary)" stroke="var(--border)" />
          <text x="248" y="222" textAnchor="middle" fill="var(--primary)" fontSize="10" fontFamily="monospace">
            pfBlockerNG
          </text>

          <path d="M320 180 H352" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="352,175 360,180 352,185" fill="var(--primary)" />

          <rect x="360" y="132" width="114" height="96" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="417" y="164" textAnchor="middle" fill="var(--foreground)" fontSize="13" fontWeight="700" fontFamily="monospace">
            Squid
          </text>
          <text x="417" y="184" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            TLS Intercept
          </text>
          <rect x="374" y="198" width="86" height="18" rx="4" fill="var(--secondary)" />
          <text x="417" y="210" textAnchor="middle" fill="var(--foreground)" fontSize="9.5" fontFamily="monospace">
            Internal CA
          </text>

          <path d="M474 180 H500" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="500,175 508,180 500,185" fill="var(--primary)" />

          <rect x="508" y="132" width="102" height="96" rx="8" fill="var(--card)" stroke="var(--status-live)" strokeOpacity="0.65" />
          <text x="559" y="164" textAnchor="middle" fill="var(--foreground)" fontSize="13" fontWeight="700" fontFamily="monospace">
            LAN
          </text>
          <text x="559" y="184" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Suricata IDS
          </text>
          <rect x="523" y="198" width="72" height="18" rx="4" fill="var(--secondary)" />
          <text x="559" y="210" textAnchor="middle" fill="var(--status-live)" fontSize="9.5" fontFamily="monospace">
            ntopng
          </text>

          <rect x="34" y="284" width="576" height="44" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="310" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            &gt; verified: NIC offloading tuned · Suricata rules curated · Video VLAN isolated
          </text>
        </svg>
      );

    case "raft-kv-k8s":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <g stroke="var(--border)" strokeWidth="1" opacity="0.55">
            <line x1="0" y1="90" x2="640" y2="90" />
            <line x1="0" y1="180" x2="640" y2="180" />
            <line x1="0" y1="270" x2="640" y2="270" />
            <line x1="160" y1="0" x2="160" y2="360" />
            <line x1="320" y1="0" x2="320" y2="360" />
            <line x1="480" y1="0" x2="480" y2="360" />
          </g>

          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--primary)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            statefulset/raftkv :: 3 pods · peer-only :7000 NetworkPolicy · CRC32 WAL
          </text>
          <text x="536" y="44" fill="var(--status-live)" fontSize="11" fontFamily="monospace">
            0 LOST
          </text>

          <rect x="34" y="128" width="110" height="104" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="89" y="158" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            raftbench
          </text>
          <text x="89" y="178" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            HTTP :8080
          </text>
          <rect x="46" y="192" width="86" height="24" rx="4" fill="var(--secondary)" />
          <text x="89" y="208" textAnchor="middle" fill="var(--primary)" fontSize="9.5" fontFamily="monospace">
            PUT / GET
          </text>

          <path d="M144 180 H182" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="182,175 190,180 182,185" fill="var(--primary)" />

          <rect x="190" y="102" width="156" height="156" rx="8" fill="var(--muted)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="268" y="130" textAnchor="middle" fill="var(--foreground)" fontSize="12.5" fontWeight="700" fontFamily="monospace">
            raftkv-0 (Leader)
          </text>
          <text x="268" y="149" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            term=2 · ReadIndex
          </text>
          <rect x="206" y="164" width="124" height="24" rx="4" fill="var(--secondary)" stroke="var(--border)" />
          <text x="268" y="180" textAnchor="middle" fill="var(--foreground)" fontSize="10" fontFamily="monospace">
            CRC32 WAL (fsync)
          </text>
          <rect x="206" y="196" width="124" height="24" rx="4" fill="var(--secondary)" stroke="var(--border)" />
          <text x="268" y="212" textAnchor="middle" fill="var(--status-live)" fontSize="10" fontFamily="monospace">
            /metrics · /readyz
          </text>
          <text x="268" y="242" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            PVC 1Gi · nonroot
          </text>

          <path d="M346 144 H406" stroke="var(--primary)" strokeWidth="1.8" strokeDasharray="4 3" />
          <polygon points="406,139 414,144 406,149" fill="var(--primary)" />
          <path d="M346 216 H406" stroke="var(--primary)" strokeWidth="1.8" strokeDasharray="4 3" />
          <polygon points="406,211 414,216 406,221" fill="var(--primary)" />
          <text x="380" y="183" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            :7000
          </text>

          <rect x="414" y="102" width="194" height="70" rx="8" fill="var(--card)" stroke="var(--status-live)" strokeOpacity="0.65" />
          <text x="511" y="128" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            raftkv-1 (Follower)
          </text>
          <text x="511" y="148" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            AppendEntries · WAL PVC
          </text>

          <rect x="414" y="188" width="194" height="70" rx="8" fill="var(--card)" stroke="var(--status-live)" strokeOpacity="0.65" />
          <text x="511" y="214" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            raftkv-2 (Follower)
          </text>
          <text x="511" y="234" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            AppendEntries · WAL PVC
          </text>

          <rect x="34" y="284" width="574" height="44" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="310" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            &gt; failover: 425.7ms recovery · 1,370/1,370 writes verified · 4,563 GET/s
          </text>
        </svg>
      );

    case "gcp-posture-scanner":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--primary)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            posture v0.1.0 :: read-only ADC -&gt; errgroup(4) -&gt; JSON + offline HTML
          </text>
          <text x="536" y="44" fill="var(--status-live)" fontSize="11" fontFamily="monospace">
            CI PASS
          </text>

          <rect x="34" y="80" width="174" height="248" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="106" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            GCP REST APIS
          </text>
          {[
            { name: "Cloud Storage", sub: "GCS-001 / 002" },
            { name: "VPC Firewalls", sub: "FW-001 / 002 / 003" },
            { name: "IAM & Keys", sub: "IAM-001 / 002 / 003" },
            { name: "Logs & VPC", sub: "LOG-001 / NET-001" },
          ].map((svc, idx) => (
            <g key={svc.name}>
              <rect
                x="50"
                y={122 + idx * 48}
                width="142"
                height="38"
                rx="5"
                fill="var(--secondary)"
                stroke="var(--border)"
              />
              <text x="62" y={139 + idx * 48} fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
                {svc.name}
              </text>
              <text x="62" y={153 + idx * 48} fill="var(--primary)" fontSize="9.5" fontFamily="monospace">
                {svc.sub}
              </text>
            </g>
          ))}

          <path d="M208 204 H242" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="242,199 250,204 242,209" fill="var(--primary)" />

          <rect x="250" y="80" width="182" height="248" rx="8" fill="var(--muted)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="268" y="106" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            SCANNER ENGINE
          </text>
          <text x="268" y="124" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            cloud-platform.read-only
          </text>
          <rect x="268" y="140" width="146" height="42" rx="5" fill="var(--secondary)" stroke="var(--border)" />
          <text x="341" y="159" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
            10 Baseline Rules
          </text>
          <text x="341" y="174" textAnchor="middle" fill="var(--primary)" fontSize="9.5" fontFamily="monospace">
            per-rule error isolation
          </text>
          <rect x="268" y="194" width="146" height="42" rx="5" fill="var(--secondary)" stroke="var(--border)" />
          <text x="341" y="213" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
            httptest Fixtures
          </text>
          <text x="341" y="228" textAnchor="middle" fill="var(--status-live)" fontSize="9.5" fontFamily="monospace">
            86.8% rule coverage
          </text>
          <rect x="268" y="248" width="146" height="60" rx="5" fill="var(--card)" stroke="var(--border)" />
          <text x="280" y="268" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            exit 0: clean
          </text>
          <text x="280" y="283" fill="var(--primary)" fontSize="9.5" fontFamily="monospace">
            exit 1: findings
          </text>
          <text x="280" y="298" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            exit 2: runtime err
          </text>

          <path d="M432 204 H462" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="462,199 470,204 462,209" fill="var(--primary)" />

          <rect x="470" y="80" width="140" height="114" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="540" y="108" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            REPORTS
          </text>
          <text x="540" y="132" textAnchor="middle" fill="var(--status-live)" fontSize="10.5" fontFamily="monospace">
            report.json
          </text>
          <text x="540" y="152" textAnchor="middle" fill="var(--primary)" fontSize="10.5" fontFamily="monospace">
            report.html
          </text>
          <text x="540" y="176" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            -demo offline
          </text>

          <rect x="470" y="210" width="140" height="118" rx="8" fill="var(--card)" stroke="var(--status-live)" strokeOpacity="0.65" />
          <text x="540" y="238" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            TERRAFORM LAB
          </text>
          <text x="540" y="262" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            $0 · zero VMs
          </text>
          <rect x="484" y="278" width="112" height="28" rx="4" fill="var(--secondary)" />
          <text x="540" y="296" textAnchor="middle" fill="var(--status-live)" fontSize="9.5" fontFamily="monospace">
            var.remediated
          </text>
        </svg>
      );

    case "netflow-ids-xai":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--status-live)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            netflow-ids-xai :: temporal+host split -&gt; XGBoost @ 1% FPR -&gt; TreeSHAP
          </text>

          <rect x="34" y="80" width="276" height="156" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="106" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            LEAKAGE AUDIT (REC @ 1% FPR)
          </text>
          <text x="52" y="136" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            naive_random (100% host leak)
          </text>
          <text x="292" y="136" textAnchor="end" fill="var(--accent-red)" fontSize="10" fontFamily="monospace">
            89.5%
          </text>
          <rect x="52" y="144" width="240" height="10" rx="5" fill="var(--secondary)" />
          <rect x="52" y="144" width="215" height="10" rx="5" fill="var(--accent-red)" />

          <text x="52" y="178" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            temporal_host (0% host leak)
          </text>
          <text x="292" y="178" textAnchor="end" fill="var(--status-live)" fontSize="10" fontFamily="monospace">
            54.5%
          </text>
          <rect x="52" y="186" width="240" height="10" rx="5" fill="var(--secondary)" />
          <rect x="52" y="186" width="131" height="10" rx="5" fill="var(--status-live)" />

          <text x="52" y="220" fill="var(--primary)" fontSize="10" fontFamily="monospace">
            inflation exposed: +35.1 pts
          </text>

          <rect x="330" y="80" width="280" height="156" rx="8" fill="var(--muted)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="348" y="106" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            PER-ALERT SHAP DRIVERS
          </text>
          {[
            { name: "byte_asymmetry", w: 170, val: "+1.84", color: "var(--accent-red)" },
            { name: "syn_ack_ratio", w: 132, val: "+1.41", color: "var(--accent-red)" },
            { name: "pkt_rate", w: 98, val: "+0.96", color: "var(--primary)" },
            { name: "dur (s)", w: 62, val: "-0.48", color: "var(--accent-rose)" },
          ].map((drv, idx) => (
            <g key={drv.name}>
              <text x="348" y={134 + idx * 25} fill="var(--foreground)" fontSize="9.5" fontFamily="monospace">
                {drv.name}
              </text>
              <rect x="448" y={125 + idx * 25} width="102" height="8" rx="4" fill="var(--secondary)" />
              <rect x="448" y={125 + idx * 25} width={drv.w * 0.56} height="8" rx="4" fill={drv.color} />
              <text x="594" y={134 + idx * 25} textAnchor="end" fill={drv.color} fontSize="9.5" fontFamily="monospace">
                {drv.val}
              </text>
            </g>
          ))}

          <rect x="34" y="252" width="576" height="76" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="278" fill="var(--foreground)" fontSize="11" fontWeight="700" fontFamily="monospace">
            SOC EVALUATION (UNSEEN HOSTS · FUTURE WINDOW)
          </text>
          <text x="52" y="302" fill="var(--status-live)" fontSize="10.5" fontFamily="monospace">
            XGBoost: 0.9126 PR-AUC · 61.4% Rec@1%FPR · 16 pytest PASS · Docker non-root
          </text>
        </svg>
      );

    case "bittorrent-go":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--primary)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            bittorrent-go :: 5x 16 KiB pipelined blocks -&gt; SHA-1 verify -&gt; WriteAt
          </text>

          <rect x="34" y="84" width="160" height="240" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="110" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            PEER SWARM
          </text>
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect
                x="50"
                y={128 + row * 44}
                width="128"
                height="32"
                rx="5"
                fill="var(--secondary)"
                stroke={row < 3 ? "var(--primary)" : "var(--border)"}
                strokeOpacity={row < 3 ? 0.75 : 1}
              />
              <circle cx="64" cy={144 + row * 44} r="3.5" fill={row < 3 ? "var(--status-live)" : "var(--muted-foreground)"} />
              <text x="76" y={148 + row * 44} fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
                peer_{row + 1} · TCP
              </text>
            </g>
          ))}

          <path d="M194 160 H232" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="232,155 240,160 232,165" fill="var(--primary)" />
          <path d="M194 224 H232" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="232,219 240,224 232,229" fill="var(--primary)" />

          <rect x="240" y="84" width="196" height="240" rx="8" fill="var(--muted)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="258" y="110" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            PIECE VERIFIER
          </text>
          <text x="258" y="128" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            info_hash · SHA-1 check
          </text>

          <g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const col = idx % 4;
              const row = Math.floor(idx / 4);
              const verified = idx !== 5;
              return (
                <g key={idx}>
                  <rect
                    x={258 + col * 41}
                    y={146 + row * 42}
                    width="34"
                    height="32"
                    rx="4"
                    fill="var(--secondary)"
                    stroke={verified ? "var(--status-live)" : "var(--primary)"}
                  />
                  <text
                    x={275 + col * 41}
                    y={166 + row * 42}
                    textAnchor="middle"
                    fill={verified ? "var(--status-live)" : "var(--primary)"}
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    #{idx}
                  </text>
                </g>
              );
            })}
          </g>

          <rect x="258" y="244" width="160" height="62" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="270" y="266" fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
            path guard: no ..
          </text>
          <text x="270" y="286" fill="var(--status-live)" fontSize="10.5" fontFamily="monospace">
            29 offline tests PASS
          </text>

          <path d="M436 204 H470" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="470,199 478,204 470,209" fill="var(--primary)" />

          <rect x="478" y="84" width="132" height="240" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="544" y="110" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            DISK I/O
          </text>
          <text x="544" y="130" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            WriteAt offsets
          </text>
          {[0, 1, 2, 3].map((blk) => (
            <rect
              key={blk}
              x="496"
              y={152 + blk * 36}
              width="96"
              height="24"
              rx="4"
              fill="var(--secondary)"
              stroke="var(--border)"
            />
          ))}
          <text x="544" y="168" textAnchor="middle" fill="var(--status-live)" fontSize="9.5" fontFamily="monospace">
            0x0000 verified
          </text>
          <text x="544" y="204" textAnchor="middle" fill="var(--status-live)" fontSize="9.5" fontFamily="monospace">
            0x4000 verified
          </text>
          <text x="544" y="240" textAnchor="middle" fill="var(--status-live)" fontSize="9.5" fontFamily="monospace">
            0x8000 verified
          </text>
          <text x="544" y="276" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            ~2,200 LOC Go
          </text>
        </svg>
      );

    case "packet-router-rl":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--primary)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            MaskablePPO :: 10M steps · 95.8% win rate · 98.5% DDoS blocked
          </text>

          {[
            { y: 92, label: "E1 · Normal", color: "var(--status-live)" },
            { y: 164, label: "E2 · DDoS Burst", color: "var(--primary)" },
            { y: 236, label: "E3 · Mixed", color: "var(--foreground)" },
          ].map((entry) => (
            <g key={entry.label}>
              <rect x="34" y={entry.y} width="122" height="44" rx="6" fill="var(--card)" stroke="var(--border)" />
              <circle cx="48" cy={entry.y + 22} r="4" fill={entry.color} />
              <text x="60" y={entry.y + 26} fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
                {entry.label}
              </text>
            </g>
          ))}

          <g stroke="var(--border)" strokeWidth="1.5">
            <line x1="156" y1="114" x2="236" y2="128" />
            <line x1="156" y1="186" x2="236" y2="128" stroke="var(--primary)" strokeDasharray="4 4" />
            <line x1="156" y1="186" x2="236" y2="228" stroke="var(--primary)" />
            <line x1="156" y1="258" x2="236" y2="228" />
            <line x1="362" y1="128" x2="444" y2="108" />
            <line x1="362" y1="128" x2="444" y2="178" />
            <line x1="362" y1="228" x2="444" y2="178" />
            <line x1="362" y1="228" x2="444" y2="256" stroke="var(--primary)" strokeWidth="2" />
          </g>

          <rect x="236" y="98" width="126" height="60" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="299" y="122" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            Router L1
          </text>
          <rect x="252" y="134" width="94" height="8" rx="4" fill="var(--secondary)" />
          <rect x="252" y="134" width="54" height="8" rx="4" fill="var(--status-live)" />

          <rect x="236" y="198" width="126" height="60" rx="8" fill="var(--muted)" stroke="var(--primary)" />
          <text x="299" y="222" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            Router L2
          </text>
          <rect x="252" y="234" width="94" height="8" rx="4" fill="var(--secondary)" />
          <rect x="252" y="234" width="76" height="8" rx="4" fill="var(--primary)" />

          {[
            { y: 82, title: "Server A", fill: 58, color: "var(--status-live)" },
            { y: 152, title: "Server B", fill: 44, color: "var(--status-live)" },
          ].map((srv) => (
            <g key={srv.title}>
              <rect x="444" y={srv.y} width="166" height="54" rx="8" fill="var(--card)" stroke="var(--border)" />
              <text x="460" y={srv.y + 24} fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
                {srv.title}
              </text>
              <rect x="460" y={srv.y + 34} width="134" height="8" rx="4" fill="var(--secondary)" />
              <rect x="460" y={srv.y + 34} width={srv.fill} height="8" rx="4" fill={srv.color} />
            </g>
          ))}

          <rect x="444" y="224" width="166" height="64" rx="8" fill="var(--muted)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="527" y="250" textAnchor="middle" fill="var(--primary)" fontSize="12" fontWeight="700" fontFamily="monospace">
            QUARANTINE
          </text>
          <text x="527" y="270" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
            98.5% DDoS purged
          </text>

          <rect x="34" y="302" width="576" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="322" fill="var(--muted-foreground)" fontSize="10.5" fontFamily="monospace">
            eval: 500 unseen seeds · p = 7.5e-60 vs baseline · 16 pytest suites
          </text>
        </svg>
      );

    case "hospital-portal":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--status-live)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            intranet-lan :: Auth.js v5 RBAC -&gt; PostgreSQL tsvector -&gt; Operative PDF
          </text>

          <rect x="34" y="80" width="176" height="248" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="52" y="106" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            ACCESS GATE
          </text>
          <rect x="52" y="124" width="140" height="44" rx="6" fill="var(--secondary)" stroke="var(--primary)" />
          <text x="122" y="144" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="700" fontFamily="monospace">
            ROLE: ADMIN
          </text>
          <text x="122" y="160" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            Audit &amp; Users
          </text>

          <rect x="52" y="182" width="140" height="44" rx="6" fill="var(--secondary)" stroke="var(--status-live)" strokeOpacity="0.7" />
          <text x="122" y="202" textAnchor="middle" fill="var(--status-live)" fontSize="11" fontWeight="700" fontFamily="monospace">
            ROLE: DOCTOR
          </text>
          <text x="122" y="218" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="monospace">
            Clinical Reports
          </text>

          <rect x="52" y="246" width="140" height="62" rx="6" fill="var(--bg-deep)" stroke="var(--border)" />
          <text x="64" y="268" fill="var(--foreground)" fontSize="10" fontFamily="monospace">
            bcrypt + JWT
          </text>
          <text x="64" y="286" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Server Validation
          </text>

          <path d="M210 204 H244" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="244,199 252,204 244,209" fill="var(--primary)" />

          <rect x="252" y="80" width="358" height="248" rx="8" fill="var(--card)" stroke="var(--border)" />
          <rect x="272" y="100" width="218" height="28" rx="5" fill="var(--bg-deep)" stroke="var(--border)" />
          <text x="284" y="118" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            search: cesarienne (tsvector)
          </text>
          <rect x="500" y="100" width="90" height="28" rx="5" fill="var(--primary)" />
          <text x="545" y="118" textAnchor="middle" fill="var(--primary-foreground)" fontSize="10.5" fontWeight="700" fontFamily="monospace">
            PDF Print
          </text>

          <rect x="272" y="144" width="318" height="84" rx="6" fill="var(--bg-deep)" stroke="var(--border)" />
          <text x="288" y="166" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            Compte Rendu Opératoire
          </text>
          <rect x="288" y="180" width="240" height="8" rx="3" fill="var(--secondary)" />
          <rect x="288" y="196" width="280" height="8" rx="3" fill="var(--secondary)" />
          <rect x="288" y="212" width="190" height="8" rx="3" fill="var(--secondary)" />

          <rect x="272" y="242" width="152" height="66" rx="6" fill="var(--secondary)" stroke="var(--border)" />
          <text x="288" y="266" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            PostgreSQL 16
          </text>
          <text x="288" y="286" fill="var(--status-live)" fontSize="10.5" fontFamily="monospace">
            LAN-only server
          </text>

          <rect x="438" y="242" width="152" height="66" rx="6" fill="var(--secondary)" stroke="var(--border)" />
          <text x="454" y="266" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Prisma 7 ORM
          </text>
          <text x="454" y="286" fill="var(--primary)" fontSize="10.5" fontFamily="monospace">
            Stats + Records
          </text>
        </svg>
      );

    case "ctf-writeups":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--primary)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            picoctf-writeups :: 55 solved · NexTrace CTF 2025 (PWN / RE / Linux)
          </text>

          <rect x="34" y="80" width="320" height="248" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="54" y="108" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            CATEGORY BREAKDOWN (55)
          </text>
          {[
            { name: "General Skills", count: "27", w: 220, color: "var(--primary)" },
            { name: "AI Foundations", count: "16", w: 140, color: "var(--primary)" },
            { name: "Cryptography", count: "08", w: 80, color: "var(--status-live)" },
            { name: "Web Exploit", count: "03", w: 42, color: "var(--foreground)" },
            { name: "Forensics", count: "01", w: 22, color: "var(--muted-foreground)" },
          ].map((cat, idx) => (
            <g key={cat.name}>
              <text x="54" y={142 + idx * 38} fill="var(--muted-foreground)" fontSize="10.5" fontFamily="monospace">
                {cat.name}
              </text>
              <text x="334" y={142 + idx * 38} textAnchor="end" fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
                {cat.count}
              </text>
              <rect x="54" y={150 + idx * 38} width="280" height="8" rx="4" fill="var(--secondary)" />
              <rect x="54" y={150 + idx * 38} width={cat.w} height="8" rx="4" fill={cat.color} />
            </g>
          ))}

          <rect x="374" y="80" width="236" height="248" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="394" y="108" fill="var(--primary)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            $ ./solve.py
          </text>
          <text x="394" y="140" fill="var(--muted-foreground)" fontSize="10.5" fontFamily="monospace">
            &gt; file target_bin
          </text>
          <text x="394" y="164" fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
            ELF 64-bit LSB
          </text>
          <text x="394" y="196" fill="var(--muted-foreground)" fontSize="10.5" fontFamily="monospace">
            &gt; nc ctf.host 1337
          </text>
          <rect x="394" y="216" width="196" height="36" rx="5" fill="var(--secondary)" stroke="var(--status-live)" strokeOpacity="0.65" />
          <text x="492" y="238" textAnchor="middle" fill="var(--status-live)" fontSize="10.5" fontFamily="monospace">
            picoCTF&#123;verified&#125;
          </text>
          <text x="394" y="286" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            GitHub Actions README
          </text>
          <text x="394" y="304" fill="var(--primary)" fontSize="10" fontFamily="monospace">
            auto-synced on push
          </text>
        </svg>
      );

    case "sahl-android":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--status-live)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            sahl v1.4.0 :: 10 Gradle modules · 332 unit tests · zero-INTERNET F-Droid
          </text>

          <rect x="34" y="80" width="220" height="248" rx="8" fill="var(--muted)" stroke="var(--primary)" />
          <text x="54" y="110" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            APP SHELL + HILT
          </text>
          <rect x="54" y="128" width="180" height="36" rx="5" fill="var(--secondary)" stroke="var(--border)" />
          <text x="144" y="150" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="monospace">
            Jetpack Compose + M3
          </text>
          <rect x="54" y="176" width="180" height="36" rx="5" fill="var(--secondary)" stroke="var(--border)" />
          <text x="144" y="198" textAnchor="middle" fill="var(--primary)" fontSize="10.5" fontFamily="monospace">
            Biometric App Lock
          </text>
          <rect x="54" y="224" width="180" height="36" rx="5" fill="var(--secondary)" stroke="var(--status-live)" strokeOpacity="0.65" />
          <text x="144" y="246" textAnchor="middle" fill="var(--status-live)" fontSize="10.5" fontFamily="monospace">
            NO INTERNET PERM
          </text>
          <text x="54" y="294" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            R8 + EN / FR / AR RTL
          </text>

          <rect x="278" y="80" width="332" height="248" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="298" y="108" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            10 ISOLATED ROOM MODULES
          </text>
          {[
            "Tasks",
            "Budget",
            "Habits",
            "Debts",
            "Study",
            "Notes",
            "Shopping",
            "Subs",
            "Counter",
            "Countdowns",
          ].map((mod, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            return (
              <g key={mod}>
                <rect
                  x={298 + col * 150}
                  y={124 + row * 38}
                  width="138"
                  height="28"
                  rx="5"
                  fill="var(--secondary)"
                  stroke="var(--border)"
                />
                <text
                  x={367 + col * 150}
                  y={142 + row * 38}
                  textAnchor="middle"
                  fill="var(--foreground)"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  :{mod.toLowerCase()} (Room)
                </text>
              </g>
            );
          })}
        </svg>
      );

    case "supportpilot":
      return (
        <svg
          viewBox="0 0 640 360"
          className={`h-full w-full ${className}`}
          aria-hidden="true"
        >
          <rect width="640" height="360" fill="var(--bg-deep)" />
          <rect x="28" y="24" width="584" height="32" rx="6" fill="var(--card)" stroke="var(--border)" />
          <circle cx="46" cy="40" r="4" fill="var(--primary)" />
          <text x="60" y="44" fill="var(--muted-foreground)" fontSize="11" fontFamily="monospace">
            supportpilot :: org-scoped isolation · Qdrant RAG · 161 Vitest tests
          </text>

          <rect x="34" y="84" width="160" height="110" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="114" y="110" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            Tenant A
          </text>
          <text x="114" y="132" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Google OAuth
          </text>
          <rect x="52" y="148" width="124" height="28" rx="5" fill="var(--secondary)" />
          <text x="114" y="166" textAnchor="middle" fill="var(--status-live)" fontSize="10" fontFamily="monospace">
            org_id: ws_a
          </text>

          <rect x="34" y="214" width="160" height="110" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="114" y="240" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            Webhooks
          </text>
          <text x="114" y="262" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Stripe + WhatsApp
          </text>
          <rect x="52" y="278" width="124" height="28" rx="5" fill="var(--secondary)" stroke="var(--primary)" />
          <text x="114" y="296" textAnchor="middle" fill="var(--primary)" fontSize="10" fontFamily="monospace">
            HMAC Verified
          </text>

          <path d="M194 140 H236" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="236,135 244,140 236,145" fill="var(--primary)" />
          <path d="M194 268 H236" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="236,263 244,268 236,273" fill="var(--primary)" />

          <rect x="244" y="84" width="164" height="240" rx="8" fill="var(--muted)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x="326" y="114" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            SCOPE GUARD
          </text>
          <text x="326" y="138" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Session + Org ACL
          </text>
          <rect x="262" y="162" width="128" height="36" rx="5" fill="var(--secondary)" />
          <text x="326" y="184" textAnchor="middle" fill="var(--foreground)" fontSize="10" fontFamily="monospace">
            Scoped Exports
          </text>
          <rect x="262" y="210" width="128" height="36" rx="5" fill="var(--secondary)" />
          <text x="326" y="232" textAnchor="middle" fill="var(--foreground)" fontSize="10" fontFamily="monospace">
            Scoped Deletes
          </text>
          <text x="326" y="294" textAnchor="middle" fill="var(--status-live)" fontSize="10.5" fontFamily="monospace">
            34 Vitest suites PASS
          </text>

          <path d="M408 204 H444" stroke="var(--primary)" strokeWidth="2" />
          <polygon points="444,199 452,204 444,209" fill="var(--primary)" />

          <rect x="452" y="84" width="158" height="110" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="531" y="114" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            Qdrant
          </text>
          <text x="531" y="138" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            Filtered PDF vectors
          </text>
          <text x="531" y="166" textAnchor="middle" fill="var(--primary)" fontSize="10" fontFamily="monospace">
            filter: org_id
          </text>

          <rect x="452" y="214" width="158" height="110" rx="8" fill="var(--card)" stroke="var(--border)" />
          <text x="531" y="244" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="monospace">
            MongoDB + RAG
          </text>
          <text x="531" y="268" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            OpenRouter Stream
          </text>
          <text x="531" y="296" textAnchor="middle" fill="var(--status-live)" fontSize="10" fontFamily="monospace">
            Widget + Inbox
          </text>
        </svg>
      );
  }
}
