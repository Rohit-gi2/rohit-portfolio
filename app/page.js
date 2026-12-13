import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EmailSection from "./components/EmailSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection headingLevel="h2" />
      <EducationSection />
      <section id="blog" className="portfolio-section">
        <h2 className="section-title">Blog</h2>
        <p className="text-center text-muted">Posts coming soon.</p>
      </section>
      <EmailSection />
    </>
  );
}
