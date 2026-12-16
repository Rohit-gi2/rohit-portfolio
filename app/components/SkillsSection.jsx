import { CircleStackIcon, CpuChipIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { FaAws } from "react-icons/fa";
import {
  SiAngular,
  SiClaude,
  SiCss,
  SiDocker,
  SiFigma,
  SiFramer,
  SiGithubactions,
  SiKubernetes,
  SiLinux,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiShadcnui,
  SiStorybook,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";

const technologyIcons = new Map([
  ["React", SiReact],
  ["TypeScript", SiTypescript],
  ["Next.js", SiNextdotjs],
  ["Tailwind CSS", SiTailwindcss],
  ["Tailwind", SiTailwindcss],
  ["Angular", SiAngular],
  ["Node.js", SiNodedotjs],
  ["Python", SiPython],
  ["AWS", FaAws],
  ["PostgreSQL", SiPostgresql],
  ["Docker", SiDocker],
  ["Figma", SiFigma],
  ["MUI", SiMui],
  ["shadcn", SiShadcnui],
  ["Framer", SiFramer],
  ["Storybook", SiStorybook],
  ["CSS", SiCss],
  ["Kubernetes", SiKubernetes],
  ["Terraform", SiTerraform],
  ["GitHub Actions", SiGithubactions],
  ["Linux", SiLinux],
  ["Vercel", SiVercel],
  ["SQL", CircleStackIcon],
  ["LLM", CpuChipIcon],
  ["Agentic AI", SparklesIcon],
  ["OpenAI", TbBrandOpenai],
  ["Claude", SiClaude],
]);

const skills = [
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, and performant user interfaces with modern frameworks and tools.",
    tools: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Angular"],
  },
  {
    title: "Backend & Cloud",
    description: "Designing scalable APIs and cloud-native architectures that handle millions of requests.",
    tools: ["Node.js", "Python", "AWS", "PostgreSQL", "Docker"],
  },
  {
    title: "Design & UX",
    description: "Creating user-centered interfaces from wire-frames and high-fidelity prototypes.",
    tools: ["Figma", "MUI", "Tailwind", "shadcn", "Framer", "Storybook", "CSS"],
  },
  {
    title: "DevOps & Infrastructure",
    description: "Automating deployments, managing CI/CD pipelines, and keeping systems reliable at scale.",
    tools: ["Kubernetes", "Terraform", "GitHub Actions", "Linux", "Vercel"],
  },
  {
    title: "Data & AI",
    description: "Working with data pipelines, machine learning models, and intelligent automation.",
    tools: ["Python", "SQL", "LLM", "Agentic AI", "OpenAI", "Claude"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section">
      <header className="mb-12 text-center sm:mb-20">
        <span className="inline-flex rounded-full border border-accent/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-accent">EXPERTISE</span>
        <h2 className="mt-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">Skills &amp; Tools</h2>
        <p className="mt-4 text-base text-muted sm:text-lg">The strengths and tools I bring to my work.</p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ title, description, tools }) => (
          <article key={title} className="glass-panel p-6">
            <h3 className="text-xl font-semibold text-accent">{title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{description}</p>
            <div className="mt-5">
              <ul className="flex flex-wrap gap-2">
                {tools.map((tool) => {
                  const Icon = technologyIcons.get(tool);
                  return (
                    <li key={tool} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-muted">
                      {Icon && <Icon aria-hidden="true" className="size-4 shrink-0 text-accent" />}
                      {tool}
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
