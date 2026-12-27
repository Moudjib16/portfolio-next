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
    <section id="about" className="mb-14 scroll-mt-16 lg:mb-0">
      <div className="lg:sticky lg:top-16">
        <SectionHeader index="01" eyebrow={copy.eyebrow} heading={copy.heading} />

        <div className="hypr-pane mb-3 space-y-3.5 p-5 font-sans text-sm leading-relaxed text-card-foreground/90 sm:text-[15px]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <ZshTerminal />
      </div>
    </section>
  );
}
