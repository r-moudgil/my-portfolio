import HeroSection from "./components/HeroSection";
import Experience from "./components/Experience";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import SkillsSection from "./components/SkillsSection";
import InterestsSection from "./components/InterestsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection/>
      <Experience/>
      <SkillsSection/>
      <ProjectsSection/>
      <InterestsSection/>
      <ContactSection/>
    </>
  );
}