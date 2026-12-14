import Image from "next/image";
import blogCover from "@/public/images/projects/7.jpg";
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
        <article className="glass-panel mx-auto max-w-sm overflow-hidden">
          <Image
            src={blogCover}
            alt=""
            sizes="(min-width: 424px) 384px, calc(100vw - 40px)"
            className="block h-36 w-full object-cover"
          />
          <div className="p-5 sm:p-6">
            <p className="text-sm font-semibold text-accent">DEV Community</p>
            <h3 className="mt-2 text-lg leading-snug font-semibold">Beyond Prompting: Developing and Reviewing AI-Generated Code</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">A look at developing with AI-generated code and the role of code review in that workflow.</p>
            <a
              href="https://dev.to/rohit_dev/beyond-prompting-developing-and-reviewing-ai-generated-code-42f0"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
            >
              Read on DEV <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </section>
      <EmailSection />
    </>
  );
}
