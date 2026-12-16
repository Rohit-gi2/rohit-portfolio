import ProjectCard from "./ProjectCard";
import mobilityDirectImage from "@/public/images/projects/1_1.png";
import reconciliationImage from "@/public/images/projects/1.png";
import inventracImage from "@/public/images/projects/2.png";
import atmosphericImage from "@/public/images/projects/3.png";
import cryosphereImage from "@/public/images/projects/4.png";
import dashboardImage from "@/public/images/projects/5.png";

const projects = [
  {
    title: "Mobility Direct",
    description: "I built permission-aware case management workflows for this ADA paratransit eligibility platform. I also developed the frontend for CertiBot, which helps case managers look up eligibility, certification expiration dates, and scheduled interviews, and integrated real-time document generation updates.",
    stack: "React · TypeScript · Ant Design · WebSocket · .NET APIs",
    imgUrl: mobilityDirectImage,
    previewUrl: "https://mtmtransit.com/mobility-direct/",
    previewLabel: "Website",
  },
  {
    title: "Bank-to-Invoice Reconciliation",
    id: "bank-to-invoice-reconciliation",
    description: "AI-enabled financial reconciliation system that matches bank transactions to invoices using deterministic rules and Gemini function calling. Asynchronous CSV processing, decision review and audit logs support traceable reconciliation workflows.",
    stack: "React · FastAPI · PostgreSQL · Gemini API · RabbitMQ · Docker",
    gitUrl: "https://github.com/Rohit-gi2/reconciliation-agent",
    imgUrl: reconciliationImage,
  },
  {
    title: "Inventrac",
    description: "Full-stack inventory tracker with product search, sorting, and inventory management backed by a REST API and relational database.",
    stack: "React · FastAPI · PostgreSQL",
    gitUrl: "https://github.com/Rohit-gi2/inventrac",
    imgUrl: inventracImage,
  },
  {
    title: "Atmospheric Products Platform",
    description: "Provides researchers an accessible interface to browse and visualize 15+ cryosphere and polar wind products. SQL indexing cut image retrieval time by 5 seconds, and Python scripts synchronize imagery every six hours.",
    stack: "React · Tailwind CSS · Node.js · Python · MySQL · GraphQL · Docker",
    previewUrl: "https://stratus.ssec.wisc.edu/data/",
    imgUrl: atmosphericImage,
    previewLabel: "Website",
  },
  {
    title: "Global Cryosphere Watch",
    description: "Modernized a scientific research site with a custom PHP theme and plugins, JavaScript based filtering across five tables, and downloads for snow trackers.",
    stack: "JavaScript · MySQL · PHP · Bootstrap",
    imgUrl: cryosphereImage,
    previewUrl: "https://globalcryospherewatch.org/",
    previewLabel: "Website",
  },
  {
    title: "Admin Dashboard",
    description: "Built administrative views with interactive area charts, client-side navigation, and pagination.",
    stack: "React · Recharts · Context API · React Router",
    imgUrl: dashboardImage,
    gitUrl: "https://github.com/Rohit-gi/AdminPanel",
    previewUrl: "https://react-admin-chart.netlify.app/",
    previewLabel: "Dashboard",
  },
];

export default function ProjectsSection({ headingLevel: Heading = "h1" }) {
  return (
    <section id="projects" className="portfolio-section">
      <header className="mb-12 text-center sm:mb-20">
        <span className="inline-flex rounded-full border border-accent/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-accent">PROJECTS</span>
        <Heading className="mt-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">Featured Projects</Heading>
        <p className="mt-4 text-base text-muted sm:text-lg">Selected work and what came out of it.</p>
      </header>
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.title} id={project.id} className="scroll-mt-24">
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
