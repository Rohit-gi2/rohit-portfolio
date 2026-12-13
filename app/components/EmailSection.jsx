"use client";

import { useState } from "react";
import Image from "next/image";
import { EnvelopeIcon, MapPinIcon, PaperAirplaneIcon, PhoneIcon } from "@heroicons/react/24/outline";
import githubIcon from "@/public/images/github-icon.svg";
import linkedinIcon from "@/public/images/linkedin-icon.svg";

const fieldClass = "mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-foreground placeholder:text-muted/75";
const socialClass = "grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 hover:border-accent/50 hover:bg-white/10";

export default function EmailSection() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const fields = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fields.get("email"),
          subject: fields.get("subject"),
          message: `Name: ${fields.get("name")}\n\n${fields.get("message")}`,
        }),
      });
      const result = await response.json();
      setStatus(response.ok && result.success && !result.data?.error ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="portfolio-section">
      <header className="mb-12 text-center sm:mb-20">
        <span className="inline-flex rounded-full border border-accent/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-accent">CONTACT</span>
        <h2 className="mt-5 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">Get In Touch</h2>
        <p className="mt-4 text-base text-muted sm:text-lg">Have a project or a role in mind? Send me a message.</p>
      </header>
      <div className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="glass-panel p-6 sm:p-8">
          <dl className="space-y-5">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <EnvelopeIcon aria-hidden="true" className="size-10 rounded-xl border border-white/10 bg-white/5 p-2.5 text-accent" />
              <div>
                <dt className="text-sm text-muted">Email</dt>
                <dd><a href="mailto:i.rohit777@outlook.com" className="break-all font-semibold hover:text-accent">i.rohit777@outlook.com</a></dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <MapPinIcon aria-hidden="true" className="size-10 rounded-xl border border-white/10 bg-white/5 p-2.5 text-accent" />
              <div>
                <dt className="text-sm text-muted">Location</dt>
                <dd className="font-semibold">Dallas, TX</dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <PhoneIcon aria-hidden="true" className="size-10 rounded-xl border border-white/10 bg-white/5 p-2.5 text-accent" />
              <div>
                <dt className="text-sm text-muted">Phone</dt>
                <dd><a href="tel:+16082398983" className="font-semibold hover:text-accent">+1-608-239-8983</a></dd>
              </div>
            </div>
          </dl>
          <div className="mt-7 flex gap-3">
            <a href="https://github.com/Rohit-gi2" aria-label="GitHub" className={socialClass}><Image src={githubIcon} alt="" width={20} height={20} /></a>
            <a href="https://www.linkedin.com/in/rohit-k96/" aria-label="LinkedIn" className={socialClass}><Image src={linkedinIcon} alt="" width={20} height={20} /></a>
          </div>
        </div>
        <div className="glass-panel p-6 sm:p-8">
          {status === "sent" ? (
            <p role="status" className="text-accent">Message sent successfully.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-muted">
                  Name
                  <input name="name" autoComplete="name" required placeholder="Your name" className={fieldClass} />
                </label>
                <label className="block text-sm font-medium text-muted">
                  Email
                  <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={fieldClass} />
                </label>
              </div>
              <label className="block text-sm font-medium text-muted">
                Subject
                <input name="subject" required placeholder="What is it about?" className={fieldClass} />
              </label>
              <label className="block text-sm font-medium text-muted">
                Message
                <textarea name="message" rows={5} required placeholder="Tell me about your project or role" className={fieldClass + " resize-y"} />
              </label>
              {status === "error" && <p role="alert" className="text-sm text-rose-200">Your message could not be sent. Try again or email me directly.</p>}
              <button type="submit" disabled={status === "sending"} className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-background hover:bg-cyan-200 disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send message"}
                <PaperAirplaneIcon aria-hidden="true" className="size-5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
