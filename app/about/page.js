import AboutSection from "../components/AboutSection";
import ExperienceSection from "../components/ExperienceSection";
import SkillsSection from "../components/SkillsSection";
import EducationSection from "../components/EducationSection";

export const metadata = { title: "About | Rohit" };

export default function AboutPage() {
  return (
    <div className="pt-10">
      <AboutSection headingLevel="h1" />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
    </div>
  );
}
