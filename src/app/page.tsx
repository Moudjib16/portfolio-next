import AboutSection from "@/components/AboutSection";
import CommandPrompt from "@/components/CommandPrompt";
import ContactSection from "@/components/ContactSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LabsSection from "@/components/LabsSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="skip-link rounded-md bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <CommandPrompt />
      <main id="main">
        <Hero />

        <div className="relative">
          <div className="bg-blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1100px] space-y-24 px-5 py-20 sm:space-y-28 sm:py-24">
            <div className="lg:grid lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-14">
              <AboutSection />
              <ExperienceSection />
            </div>

            <ProjectsSection />
            <LabsSection />
            <SkillsSection />
            <EducationSection />
            <ContactSection />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
