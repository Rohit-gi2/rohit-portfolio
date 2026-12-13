"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const sections = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Blog", "Contact"];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      setScrolled(window.scrollY > 0);
      if (pathname !== "/") return;
      const visibleSection = sections.findLast((section) => {
        const element = document.getElementById(section.toLowerCase());
        return element && element.getBoundingClientRect().top <= 120;
      });
      setActive(visibleSection?.toLowerCase() ?? "home");
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  const currentSection = pathname === "/" ? active : pathname.slice(1);

  return (
    <nav
      aria-label="Portfolio"
      className={`fixed inset-x-0 top-0 z-20 backdrop-blur-xl motion-safe:transition-colors ${scrolled ? "bg-background/75" : "bg-transparent"}`}
    >
      <div className="mx-auto grid min-h-16 max-w-[84rem] grid-cols-[1fr_auto_auto] items-center gap-x-3 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:pt-2">
        <Link href="/#home" onClick={() => setOpen(false)} className="w-fit">
          <Image src="/images/logo.png" alt="Rohit, home" width={44} height={44} className="h-auto" />
        </Link>
        <button type="button" aria-expanded={open} aria-controls="portfolio-links" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="col-start-3 row-start-1 rounded-lg border border-line p-2 lg:hidden">
          {open ? <XMarkIcon className="size-5" /> : <Bars3Icon className="size-5" />}
        </button>
        <ul id="portfolio-links" className={(open ? "flex" : "hidden") + " col-span-3 mb-3 flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-1.5 lg:col-span-1 lg:mb-0 lg:flex lg:flex-row lg:rounded-full"}>
          {sections.map((section) => {
            const id = section.toLowerCase();
            return (
              <li key={id}>
                <Link href={"/#" + id} onClick={() => setOpen(false)} aria-current={currentSection === id ? "location" : undefined} className="block rounded-full px-3 py-2 text-sm font-medium text-muted hover:bg-white/5 hover:text-white aria-[current=location]:bg-cyan-300/15 aria-[current=location]:text-accent aria-[current=location]:ring-1 aria-[current=location]:ring-inset aria-[current=location]:ring-accent/35 xl:px-5">
                  {section}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/#contact" onClick={() => setOpen(false)} className="col-start-2 row-start-1 justify-self-end rounded-full border border-accent/45 px-3 py-2 text-sm font-semibold text-accent hover:bg-accent/10 sm:px-5 lg:col-start-3">
          Hire me
        </Link>
      </div>
    </nav>
  );
}
