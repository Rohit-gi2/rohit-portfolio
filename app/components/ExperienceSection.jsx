import { BriefcaseIcon } from "@heroicons/react/24/outline";

const roles = [
  {
    organization: "MTM Health",
    title: "Senior Software Developer, UI",
    dates: "Aug 2025 – Sep 2026",
    description: "Built permission-aware eligibility workflows in Mobility Direct for 500+ case managers on a platform supporting 100K+ annual certifications. Built the frontend for CertiBot and introduced React Query caching, reducing redundant API calls by 10%.",
  },
  {
    organization: "UW–Madison Space Science and Engineering Center",
    title: "Software Developer",
    dates: "Jun 2024 – May 2025",
    description: "Built an accessible platform for researchers to browse cryosphere and polar wind imagery. Optimized SQL queries for 15+ scientific products, reducing image retrieval time by five seconds, and automated image synchronization every six hours.",
  },
  {
    organization: "Blemacion Technologies",
    title: "Software Engineer II",
    dates: "Nov 2021 – Jun 2023",
    description: "Built reusable order creation and status tracking workflows in Next.js and TypeScript, improving tracking efficiency by 15%. Developed reporting dashboards with server-side sorting, filtering, and pagination.",
  },
  {
    organization: "Blemacion Technologies",
    title: "Software Engineer",
    dates: "Sep 2018 – Oct 2021",
    description: "Built 5+ React enabled interfaces for restaurant supply chain planning and supplier capacity workflows, increasing supplier participation by 20%. Developed an ERP configuration tool backed by Flask and PostgreSQL.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="portfolio-section">
      <header className="mb-12 text-center sm:mb-20">
        <span className="inline-flex rounded-full border border-accent/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-accent">EXPERIENCE</span>
        <h2 className="mt-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">Experience</h2>
        <p className="mt-4 text-base text-muted sm:text-lg">Roles and contributions over the years.</p>
      </header>
      <ol className="relative mx-auto max-w-5xl space-y-6 before:absolute before:inset-y-9 before:left-2 before:w-px before:bg-accent/30 md:space-y-10 md:before:left-1/2">
        {roles.map(({ organization, title, dates, description }) => (
          <li key={title} className="group relative pl-8 md:grid md:grid-cols-2 md:gap-x-16 md:pl-0">
            <span aria-hidden="true" className="absolute top-9 left-2 size-3 -translate-x-1/2 rounded-full bg-accent ring-4 ring-background md:left-1/2" />
            <article className="glass-panel p-5 sm:p-7 md:col-start-1 md:group-even:col-start-2">
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <BriefcaseIcon aria-hidden="true" className="size-6 shrink-0 text-accent" />
                {title}
              </h3>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2 text-sm font-medium text-muted">
                <span className="text-accent">{organization}</span>
                <span aria-hidden="true">·</span>
                <span>{dates}</span>
              </p>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
