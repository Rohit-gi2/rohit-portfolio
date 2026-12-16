export default function AboutSection({ headingLevel: Heading = "h2" }) {
  return (
    <section id="about" className="portfolio-section">
      <header className="mb-8 text-center sm:mb-14">
        <span className="inline-flex rounded-full border border-accent/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-accent">
          ABOUT
        </span>
        <Heading className="mt-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">About Me</Heading>
        <p className="mt-4 text-base text-muted sm:text-lg">Background, approach and what I care about.</p>
      </header>
      <div className="grid gap-5 md:grid-cols-[2fr_1fr]">
        <div className="glass-panel space-y-4 p-6 text-lg leading-relaxed text-muted sm:p-8">
          <p>
            I am a software engineer with 5+ years of experience building enterprise web applications. I work across React and TypeScript interfaces, Python and Node.js services, and SQL databases to support workflows from data intake through review and reporting.
          </p>
          <p>
            I build full-stack applications that make complex workflows easier to manage. In my recent projects, I have built AI-assisted invoice reconciliation with background processing and audit logs, automated scientific image synchronization, and integrated real-time document generation progress into an ADA eligibility platform. Outside work, I like to play video games and experiment with Indian food recipes.
          </p>
        </div>
        <div className="glass-panel p-6 sm:p-8">
          <h3 className="text-lg font-semibold">Based in United States</h3>
          <p className="mt-3 text-muted">Open to software engineering opportunities across US</p>
          <a href="mailto:i.rohit777@outlook.com" className="mt-5 inline-block break-all text-accent hover:underline">i.rohit777@outlook.com</a>
        </div>
      </div>
    </section>
  );
}
