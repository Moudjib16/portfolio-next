"use client";

import SectionHeader from "@/components/SectionHeader";
import ZshTerminal from "@/components/ZshTerminal";
import { profile } from "@/data/profile";
import { UI_COPY, useLocale } from "@/lib/i18n";

export default function AboutSection() {
  const locale = useLocale();
  const copy = UI_COPY[locale].sections.about;
  const paragraphs = locale === "fr" ? profile.aboutParagraphsFr : profile.aboutParagraphs;

  return (
    <section id="about" className="scroll-mt-16">
      <SectionHeader index="01" eyebrow={copy.eyebrow} heading={copy.heading} />

      <div className="grid gap-3 lg:grid-cols-2 lg:items-stretch">
        <div className="hypr-pane flex flex-col justify-between p-5 sm:p-6">
          <div className="space-y-4 font-sans text-sm leading-relaxed text-card-foreground/90 sm:text-[15px]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 font-mono text-[11px] text-muted-foreground">
            <span>{profile.location}</span>
            <span className="text-primary">ESTIN Béjaïa · 2027</span>
          </div>
        </div>

        <ZshTerminal />
      </div>
    </section>
  );
}
