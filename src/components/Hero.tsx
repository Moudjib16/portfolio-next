import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import CommandPrompt from "@/components/CommandPrompt";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden border-b border-border/60 py-14 sm:py-20"
    >
      <div className="hero-aurora pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1000px] px-5">
        <div className="mb-8 max-w-xl rounded-xl border border-border bg-card/90 p-4 backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-lg font-semibold tracking-tight text-foreground"
            >
              <span className="text-primary">&gt;</span>
              <span>{profile.monogram}</span>
            </div>

            <div className="min-w-0 flex-1 space-y-1 text-xs leading-relaxed">
              <p className="font-semibold text-foreground">{profile.identity.greeting}</p>
              <p className="truncate text-muted-foreground">
                <span className="text-foreground">cwd:</span> {profile.identity.cwd}
              </p>
              <p className="text-muted-foreground">
                <span className="text-foreground">role:</span> {profile.identity.role}
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-green-400"
                />
                <span>
                  <span className="text-foreground">status:</span> {profile.identity.status}
                </span>
              </p>
            </div>
          </div>
        </div>

        <h1 className="mb-8 text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl">
          {profile.heroHeadline.map((line) => (
            <span
              key={line.text}
              className={`block ${line.muted ? "text-muted-foreground" : "text-foreground"}`}
            >
              {line.text}
            </span>
          ))}
        </h1>

        <div className="mb-7">
          <CommandPrompt />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}
