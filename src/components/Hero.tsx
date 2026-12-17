import { ArrowDownRight, ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";

const IDENTITY_ITEMS = [
  { label: "Security / Cloud / Net", highlight: true },
  { label: "Constantine, DZ", highlight: false },
  { label: "ESTIN '27", highlight: false },
  { label: "EN C1", highlight: false },
] as const;

const VERIFIED_SNAPSHOT = [
  {
    label: "Perimeter UTM",
    summary: "pfSense 2.7 + Suricata IPS/IDS, nmap-verified (Constantine 3)",
    href: "#project-university-utm",
  },
  {
    label: "Intranet App",
    summary: "LAN-only RBAC hospital portal in active use (EHS Sidi Mabrouk)",
    href: "#project-hospital-portal",
  },
  {
    label: "Systems / Go",
    summary: "BitTorrent v1 CLI (~2,200 LOC, 29 offline tests)",
    href: "#project-bittorrent-go",
  },
  {
    label: "Security Labs",
    summary: "55 picoCTF write-ups + NexTrace CTF 2025",
    href: "#project-ctf-writeups",
  },
] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden border-b border-border/70 py-14 sm:py-20"
    >
      <div className="hero-blueprint-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-5">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10">
          <div>
            <div className="mb-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg border border-border bg-card/85 px-3.5 py-2 font-mono text-xs backdrop-blur-sm">
              <span className="inline-flex items-center gap-2 text-status-live">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-status-live" />
                <span className="font-semibold">ONLINE</span>
              </span>
              {IDENTITY_ITEMS.map((item) => (
                <span key={item.label} className="inline-flex items-center gap-3">
                  <span className="text-border" aria-hidden="true">
                    ·
                  </span>
                  <span className={item.highlight ? "text-primary" : "text-muted-foreground"}>
                    {item.label}
                  </span>
                </span>
              ))}
            </div>

            <h1 className="mb-5 font-sans text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-[3.25rem]">
              {profile.heroHeadline.map((line) => (
                <span
                  key={line.text}
                  className={`block ${line.muted ? "text-muted-foreground" : "text-foreground"}`}
                >
                  {line.text}
                </span>
              ))}
            </h1>

            <p className="mb-8 max-w-xl font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
              {profile.location} — network defense, Linux infrastructure, TLS/PKI, Go networking
              tools, and production systems built with strict access boundaries.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-sans text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Explore Systems</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/90 px-5 py-2.5 font-sans text-sm font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card/60 px-3 py-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card/60 px-3 py-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <aside
            aria-label="Verified systems snapshot"
            className="rounded-xl border border-border bg-card/85 p-5 shadow-lg backdrop-blur-sm"
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-border/80 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                  Verified Systems Snapshot
                </h2>
              </div>
              <span className="rounded border border-status-live/30 bg-status-live/10 px-2 py-0.5 font-mono text-[10px] font-medium text-status-live">
                4 PROOFS
              </span>
            </div>

            <ul className="divide-y divide-border/70">
              {VERIFIED_SNAPSHOT.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-1 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-semibold text-primary transition-colors group-hover:text-foreground">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-sans text-xs leading-relaxed text-muted-foreground group-hover:text-foreground/90">
                        {item.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
