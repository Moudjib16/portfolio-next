import AboutSection from "@/components/AboutSection";
import CommandPrompt from "@/components/CommandPrompt";
import ContactSection from "@/components/ContactSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HorizontalDesktop from "@/components/HorizontalDesktop";
import HyprlandMotion from "@/components/HyprlandMotion";
import HyprlandWallpaper from "@/components/HyprlandWallpaper";
import LabsSection from "@/components/LabsSection";
import LockSplash from "@/components/LockSplash";
import Navbar from "@/components/Navbar";
import OmarchyDock from "@/components/OmarchyDock";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";

const WS_PANEL =
  "ws-panel flex w-full shrink-0 items-center lg:h-full lg:w-screen lg:overflow-y-auto lg:pb-14";
const WS_INNER = "mx-auto w-full max-w-[1160px] px-3 py-10 sm:px-4 lg:py-4";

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
        <HyprlandMotion>
          <HorizontalDesktop>
            {/* Workspace 0: Home */}
            <div className="ws-panel w-full shrink-0 lg:h-full lg:w-screen">
              <Hero />
            </div>

            {/* Workspace 1: Profile & Terminal */}
            <div className={WS_PANEL}>
              <div className={`${WS_INNER} hypr-reveal`}>
                <AboutSection />
              </div>
            </div>

            {/* Workspace 2: Infrastructure & Experience */}
            <div className={WS_PANEL}>
              <div className={`${WS_INNER} hypr-reveal`}>
                <ExperienceSection />
              </div>
            </div>

            {/* Workspace 3: Systems & Security */}
            <div className={WS_PANEL}>
              <div className={WS_INNER}>
                <ProjectsSection />
              </div>
            </div>

            {/* Workspace 4: Side Domains & Labs */}
            <div className={WS_PANEL}>
              <div className={WS_INNER}>
                <LabsSection />
              </div>
            </div>

            {/* Workspace 5: Toolchain */}
            <div className={WS_PANEL}>
              <div className={`${WS_INNER} hypr-reveal`}>
                <SkillsSection />
              </div>
            </div>

            {/* Workspace 6: Education */}
            <div className={WS_PANEL}>
              <div className={`${WS_INNER} hypr-reveal`}>
                <EducationSection />
              </div>
            </div>

            {/* Workspace 7: Contact + Footer */}
            <div className={WS_PANEL}>
              <div className={`${WS_INNER} hypr-reveal space-y-6`}>
                <ContactSection />
                <div className="hidden lg:block">
                  <Footer compact />
                </div>
              </div>
            </div>
          </HorizontalDesktop>
        </HyprlandMotion>
      </main>
      <div className="lg:hidden">
        <Footer />
      </div>
      <OmarchyDock />
    </>
  );
}
