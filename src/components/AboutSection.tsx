import SectionHeader from "@/components/SectionHeader";
import ZshTerminal from "@/components/ZshTerminal";
import { profile } from "@/data/profile";

export default function AboutSection() {
  return (
    <section id="about" className="mb-16 lg:sticky lg:top-[76px] lg:mb-0">
      <SectionHeader index="01" eyebrow="PROFILE" heading="Profile" />

      <div className="mb-7 space-y-4 font-sans text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        {profile.aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <ZshTerminal />
    </section>
  );
}
