import SectionHeader from "@/components/SectionHeader";
import ZshTerminal from "@/components/ZshTerminal";
import { profile } from "@/data/profile";

export default function AboutSection() {
  return (
    <section id="about" className="mb-14 scroll-mt-16 lg:mb-0">
      <div className="lg:sticky lg:top-16">
        <SectionHeader index="01" eyebrow="PROFILE" heading="Profile" />

        <div className="hypr-pane mb-3 space-y-3.5 p-5 font-sans text-sm leading-relaxed text-card-foreground/90 sm:text-[15px]">
          {profile.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <ZshTerminal />
      </div>
    </section>
  );
}
