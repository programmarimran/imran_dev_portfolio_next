import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import WorkExperienceSection from "@/components/sections/WorkExperienceSection";
import LearningExperienceSection from "@/components/sections/LearningExperienceSection";
import EducationSection from "@/components/sections/EducationSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";

export default function HomePage() {
  return (
    <>
      <div id="hero">
        <HeroSection />
      </div>
      <div id="About">
        <AboutSection />
      </div>
      <div id="Skills">
        <SkillsSection />
      </div>
      <div id="Experience">
        <WorkExperienceSection />
      </div>
      <LearningExperienceSection />
      <div id="Education">
        <EducationSection />
      </div>
      <AchievementsSection />
      <div id="Projects">
        <ProjectsSection />
      </div>
      <div id="Contact">
        <ContactSection />
      </div>
      <ScrollToTopButton />
    </>
  );
}
