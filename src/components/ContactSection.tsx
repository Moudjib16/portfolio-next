"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/profile";
import { UI_COPY, useLocale } from "@/lib/i18n";

export default function ContactSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale];
  const contactCopy = locale === "fr" ? profile.contactFr : profile.contact;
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
    <section id="contact" className="scroll-mt-16">
      <SectionHeader
        index="07"
        eyebrow={copy.sections.contact.eyebrow}
        heading={copy.sections.contact.heading}
      />

      <div className="hypr-pane relative overflow-hidden p-6 sm:p-9">
        <div className="relative space-y-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-status-live"
            />
            <span>{contactCopy.availability}</span>
          </p>

          <div className="space-y-2">
            <h3 className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {contactCopy.headline}
            </h3>
            <p className="max-w-2xl font-sans text-sm leading-relaxed text-card-foreground/85 sm:text-base">
              {contactCopy.subtext}
            </p>
          </div>

          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-[4px] border border-border bg-bg-deep/75 p-1.5 pl-3.5">
            <span className="truncate font-mono text-xs text-foreground sm:text-sm">
              {profile.email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-border bg-card px-2.5 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-status-live" aria-hidden="true" />
                  <span className="text-status-live">{copy.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.copy}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-[4px] bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.email}</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] border border-border bg-secondary/75 px-3.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] border border-border bg-secondary/75 px-3.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
