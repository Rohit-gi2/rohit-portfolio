import Image from "next/image";
import portrait from "@/public/images/hero-image-new.png";
import { ChatBubbleOvalLeftIcon, EnvelopeIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import githubIcon from "@/public/images/github-icon.svg";
import linkedinIcon from "@/public/images/linkedin-icon.svg";

const highlights = [
  { value: "5+", label: "Years of experience", href: "#experience" },
  { value: "10+", label: "Projects delivered", href: "#projects" },
  { value: "30+", label: "Skills & tools", href: "#skills" },
];

const iconLink = "grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-muted hover:border-accent/50 hover:bg-white/10 hover:text-accent";

export default function HeroSection() {
  return (
    <section id="home" aria-labelledby="intro-heading" className="flex min-h-[min(48rem,calc(100svh-4rem))] scroll-mt-16 flex-col items-center justify-center py-14 text-center sm:pt-16 sm:pb-20">
      <a href="#contact" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:bg-accent/10">
        <ChatBubbleOvalLeftIcon aria-hidden="true" className="size-5 text-accent" />
        Let’s connect
      </a>
      <div className="mb-6 rounded-full bg-gradient-to-br from-violet-500 via-sky-400 to-accent p-[2px] shadow-[0_0_70px_-16px_#7975ff]">
        <Image src={portrait} alt="Rohit’s illustrated avatar" priority sizes="(min-width: 640px) 160px, 120px" className="size-[120px] rounded-full bg-panel object-cover sm:size-40" />
      </div>
      <p className="mb-3 text-base font-medium text-muted sm:text-lg">Hello, I’m</p>
      <h1 id="intro-heading" className="text-[clamp(4rem,9vw,6.75rem)] leading-none font-bold tracking-tighter">Rohit</h1>
      <p className="mt-5 bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-2xl font-semibold text-transparent sm:mt-7 sm:text-3xl">Software Engineer</p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        Passionate developer with 5+ years of experience building scalable web applications and crafting solutions for enterprise workflows. I combine technical expertise with design thinking to deliver products that users love
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4 sm:mt-11">
        <a href="#projects" className="rounded-full bg-accent px-7 py-3 font-semibold text-background hover:bg-cyan-200">Explore my work</a>
        <a href="#contact" className="rounded-full border border-white/20 bg-white/5 px-7 py-3 font-semibold hover:border-accent">Get in touch</a>
      </div>
      <div className="mt-9 flex flex-wrap justify-center gap-3 sm:mt-11">
        <a href="mailto:i.rohit777@outlook.com" aria-label="Email Rohit" className={iconLink}><EnvelopeIcon aria-hidden="true" className="size-5" /></a>
        <a href="https://github.com/Rohit-gi2" aria-label="GitHub" className={iconLink}><Image src={githubIcon} alt="" width={20} height={20} /></a>
        <a href="https://www.linkedin.com/in/rohit-k96/" aria-label="LinkedIn" className={iconLink}><Image src={linkedinIcon} alt="" width={20} height={20} /></a>
        <a href="#home" aria-label="Portfolio home" className={iconLink}><GlobeAltIcon aria-hidden="true" className="size-5" /></a>
      </div>
      <ul aria-label="Portfolio highlights" className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-2 sm:mt-24 sm:gap-4">
        {highlights.map(({ value, label, href }) => (
          <li key={href} className="rounded-[1.25rem] bg-[#114d73]">
            <a href={href} className="flex h-full flex-col items-center justify-center gap-1.5 rounded-[inherit] border border-sky-300/15 px-2 py-4 hover:border-accent/50 sm:py-5">
              <span className="text-2xl font-bold text-[#91bcff] tabular-nums sm:text-4xl">{value}</span>
              <span className="text-[0.625rem] font-bold tracking-wider text-[#b9d1e4] uppercase sm:text-xs">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
