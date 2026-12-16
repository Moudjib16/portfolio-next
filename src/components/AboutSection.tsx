import SectionHeader from "@/components/SectionHeader";
import ZshTerminal from "@/components/ZshTerminal";
import { profile } from "@/data/profile";

export default function AboutSection() {
  return (
    <section id="about" className="mb-16 lg:sticky lg:top-[72px] lg:mb-0">
      <SectionHeader command="Read" arg="about.md" heading="/about" />

      <div className="mb-7 space-y-4 text-sm leading-relaxed text-muted-foreground">
        {profile.aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <ZshTerminal />
    </section>
  );
}
