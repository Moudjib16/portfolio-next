import AboutSection from "@/components/AboutSection";
import CommandPrompt from "@/components/CommandPrompt";
import ContactSection from "@/components/ContactSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HyprlandMotion from "@/components/HyprlandMotion";
import HyprlandWallpaper from "@/components/HyprlandWallpaper";
import LabsSection from "@/components/LabsSection";
import LockSplash from "@/components/LockSplash";
import Navbar from "@/components/Navbar";
import OmarchyDock from "@/components/OmarchyDock";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="skip-link rounded-[4px] bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground"
      >
        Skip to content
      </a>
      <HyprlandWallpaper />
      <LockSplash />
      <Navbar />
      <CommandPrompt />
      <main id="main">
        <Hero />

        <div className="relative">
          <HyprlandMotion className="relative mx-auto max-w-[1160px] space-y-16 px-3 py-12 sm:space-y-20 sm:px-4 sm:py-16">
            <div className="hypr-reveal lg:grid lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-8">
              <AboutSection />
              <ExperienceSection />
            </div>

            <ProjectsSection />
            <LabsSection />
            <div className="hypr-reveal">
              <SkillsSection />
            </div>
            <div className="hypr-reveal">
              <EducationSection />
            </div>
            <div className="hypr-reveal">
              <ContactSection />
            </div>
          </HyprlandMotion>
        </div>
      </main>
      <Footer />
      <OmarchyDock />
    </>
  );
}
