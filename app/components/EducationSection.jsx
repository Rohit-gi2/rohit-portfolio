import { AcademicCapIcon } from "@heroicons/react/24/outline";

const education = [
  ["M.S. in Information Science", "University of Wisconsin–Madison", "2025"],
  ["Bachelor of Technology", "Delhi Technological University", "2018"],
];

export default function EducationSection() {
  return (
    <section id="education" className="portfolio-section">
      <header className="mb-12 text-center sm:mb-20">
        <span className="inline-flex rounded-full border border-accent/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-accent">EDUCATION</span>
        <h2 className="mt-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">Education</h2>
      </header>
      <ul className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2">
        {education.map(([degree, university, year, coursework]) => (
          <li key={degree} className="glass-panel p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent">
                <AcademicCapIcon aria-hidden="true" className="size-6" />
              </span>
              <div>
                <h3 className="text-xl font-semibold">{degree}</h3>
                <p className="mt-1 text-accent">{university}</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-muted">{year}</p>
            {coursework && <p className="mt-3 text-sm leading-relaxed text-muted">{coursework}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
