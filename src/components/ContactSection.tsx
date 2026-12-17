"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/profile";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact">
      <SectionHeader index="07" eyebrow="CONTACT" heading="Contact" />

      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-status-live"
            />
            <span>{profile.contact.availability}</span>
          </p>

          <div className="space-y-2">
            <h3 className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {profile.contact.headline}
            </h3>
            <p className="max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
              {profile.contact.subtext}
            </p>
          </div>

          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-border bg-background/80 p-1.5 pl-3.5">
            <span className="truncate font-mono text-xs text-foreground sm:text-sm">
              {profile.email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-status-live" aria-hidden="true" />
                  <span className="text-status-live">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-sans text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/70 px-4 py-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/70 px-4 py-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/70 hover:text-primary"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
