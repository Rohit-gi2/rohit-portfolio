import Image from "next/image";
import Link from "next/link";
import { EnvelopeIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import githubIcon from "@/public/images/github-icon.svg";
import linkedinIcon from "@/public/images/linkedin-icon.svg";

const linkClass = "grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-muted hover:border-accent/50 hover:text-accent";

export default function Footer() {
  return (
    <footer className="bg-background/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/#home" className="w-fit">
          <Image src="/images/logo.png" alt="Rohit, home" width={44} height={44} className="h-auto" />
        </Link>
        <nav aria-label="Footer links" className="flex flex-wrap gap-3">
          <a href="https://github.com/Rohit-gi2" aria-label="GitHub" className={linkClass}><Image src={githubIcon} alt="" width={20} height={20} /></a>
          <a href="https://www.linkedin.com/in/rohit-k96/" aria-label="LinkedIn" className={linkClass}><Image src={linkedinIcon} alt="" width={20} height={20} /></a>
          <Link href="/#home" aria-label="Portfolio home" className={linkClass}><GlobeAltIcon aria-hidden="true" className="size-5" /></Link>
          <a href="mailto:i.rohit777@outlook.com" aria-label="Email Rohit" className={linkClass}><EnvelopeIcon aria-hidden="true" className="size-5" /></a>
        </nav>
      </div>
    </footer>
  );
}
