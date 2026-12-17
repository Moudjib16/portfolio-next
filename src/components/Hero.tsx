import { ArrowDownRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import CommandPrompt from "@/components/CommandPrompt";
import { profile } from "@/data/profile";

const IDENTITY_ITEMS = [
  { label: "arch x86_64", highlight: true },
  { label: "sec / cloud / net", highlight: false },
  { label: "ESTIN '27", highlight: false },
  { label: "EN C1", highlight: false },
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
        <div className="max-w-3xl">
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

          <p className="mb-8 max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
            {profile.location} — network defense, Linux infrastructure, TLS/PKI, Go networking tools,
            and production systems built with strict access boundaries.
          </p>

          <div className="mb-8">
            <CommandPrompt />
          </div>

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
      </div>
    </section>
  );
}
