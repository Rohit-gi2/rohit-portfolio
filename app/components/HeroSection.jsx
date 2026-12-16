"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChatBubbleOvalLeftIcon, EnvelopeIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import portrait from "@/public/images/hero-image-new.jpg";
import githubIcon from "@/public/images/github-icon.svg";
import linkedinIcon from "@/public/images/linkedin-icon.svg";

const roles = ["Software Engineer", "Full Stack Software Developer", "AI Software Engineer"];

const steps = [
  { label: "CSV upload", detail: "FastAPI accepts bank CSVs and queues them in RabbitMQ for background processing." },
  { label: "Suggested match", detail: "Matching rules and Gemini function calling suggest invoice matches for review." },
  { label: "Human review", detail: "Reviewers compare the bank transaction with the invoice and record a decision." },
  { label: "Audit log", detail: "PostgreSQL stores review decisions so they can be traced later." },
];

const highlights = [
  { value: "5+", label: "Years of experience", href: "#experience" },
  { value: "10+", label: "Projects delivered", href: "#projects" },
  { value: "30+", label: "Skills & tools", href: "#skills" },
];

const socialLink = "grid size-11 place-items-center rounded-full border border-line hover:border-accent";

export default function HeroSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeRole, setActiveRole] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveRole((role) => (role + 1) % roles.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section id="home" aria-labelledby="intro-heading" className="relative isolate scroll-mt-16 pb-14 pt-12 sm:pt-20">
      <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 -z-10">
        <span />
        <span />
      </div>
      <div className="grid items-center gap-10 lg:min-h-[min(42rem,calc(100svh-4rem))] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <div className="hero-portrait relative mb-5 size-20">
            <Image src={portrait} alt="" priority sizes="80px" className="size-full rounded-full border border-accent/50 object-cover" />
          </div>
          <p className="mb-2 text-muted">Hello, I’m</p>
          <h1 id="intro-heading" className="text-[clamp(4rem,9vw,6.75rem)] leading-none font-bold tracking-tighter">Rohit</h1>
          <p className="mt-4 grid text-2xl font-semibold text-accent sm:text-3xl">
            <span className="sr-only">{roles.join(", ")}</span>
            <span aria-hidden="true" className="invisible col-start-1 row-start-1">{roles[1]}</span>
            {reduceMotion ? (
              <span aria-hidden="true" className="col-start-1 row-start-1">{roles[0]}</span>
            ) : (
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={activeRole}
                  aria-hidden="true"
                  className="col-start-1 row-start-1"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  {roles[activeRole]}
                </motion.span>
              </AnimatePresence>
            )}
          </p>
          <p className="mt-5 max-w-lg leading-relaxed text-muted sm:text-lg">
            I am a software engineer with 5+ years of experience building scalable web applications. I combine engineering and design thinking to develop intuitive enterprise workflows.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className="rounded-full bg-accent px-6 py-3 font-semibold text-background hover:bg-accent-hover">Explore my work</a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold hover:border-accent">
              <ChatBubbleOvalLeftIcon aria-hidden="true" className="size-5 text-accent" />
              Get in touch
            </a>
          </div>
          <div className="mt-5 flex gap-3">
            <a href="mailto:i.rohit777@outlook.com" aria-label="Email Rohit" className={socialLink}><EnvelopeIcon aria-hidden="true" className="size-5" /></a>
            <a href="https://github.com/Rohit-gi2" aria-label="GitHub" className={socialLink}><Image src={githubIcon} alt="" width={20} height={20} /></a>
            <a href="https://www.linkedin.com/in/rohit-k96/" aria-label="LinkedIn" className={socialLink}><Image src={linkedinIcon} alt="" width={20} height={20} /></a>
            <a href="#home" aria-label="Portfolio home" className={socialLink}><GlobeAltIcon aria-hidden="true" className="size-5" /></a>
          </div>
        </div>
        <motion.div
          className="glass-panel hero-workflow p-5 sm:p-7"
          initial={reduceMotion ? false : { opacity: 0.85, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4 }}
        >
          <h2 className="text-xl font-semibold">Project: Bank-to-Invoice Reconciliation</h2>
          <ol className="mt-5 space-y-2">
            {steps.map(({ label }, index) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-pressed={activeStep === index}
                  aria-controls="reconciliation-step"
                  className="flex w-full items-center gap-3 rounded-xl border border-line bg-raised px-4 py-2.5 text-left text-sm font-medium text-muted hover:border-accent/50 aria-pressed:border-accent/50 aria-pressed:bg-accent/10 aria-pressed:text-accent"
                >
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-current" />
                  {label}
                </button>
              </li>
            ))}
          </ol>
          <p id="reconciliation-step" aria-live="polite" className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-muted">
            {steps[activeStep].detail}
          </p>
          <a href="#bank-to-invoice-reconciliation" className="text-sm font-semibold text-accent hover:underline">View project <span aria-hidden="true">↓</span></a>
        </motion.div>
      </div>
      <ul aria-label="Portfolio highlights" className="mt-14 grid w-full grid-cols-3 gap-2 text-center sm:mt-20 sm:gap-4 lg:mt-32">
        {highlights.map(({ value, label, href }) => (
          <li key={href} className="glass-panel">
            <a href={href} className="flex h-full flex-col items-center justify-center gap-1.5 rounded-[inherit] px-2 py-4 hover:bg-accent/5 sm:py-5">
              <span className="text-2xl font-bold text-accent tabular-nums sm:text-4xl">{value}</span>
              <span className="text-[0.625rem] font-bold tracking-wider text-muted uppercase sm:text-xs">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
