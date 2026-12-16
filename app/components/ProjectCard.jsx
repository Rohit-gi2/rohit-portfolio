"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function ProjectCard({ imgUrl, title, description, stack, gitUrl, previewUrl, previewLabel }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="glass-panel flex h-full flex-col overflow-hidden hover:border-accent/40 hover:bg-raised"
      initial={reduceMotion ? false : { opacity: 0.85, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
    >
      {imgUrl && (
        <div className="relative aspect-video shrink-0 border-b border-line">
          <Image
            src={imgUrl}
            alt={`${title} interface screenshot`}
            fill
            sizes="(min-width: 1152px) 534px, (min-width: 768px) calc(50vw - 42px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{description}</p>
        <ul aria-label="Technologies" className="mb-5 mt-4 flex flex-wrap gap-2">
          {stack.split(" · ").map((tool) => (
            <li key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-muted">{tool}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-accent">
          {previewUrl && <a href={previewUrl} className="hover:underline" aria-label={previewLabel + " for " + title}>{previewLabel} ↗</a>}
          {gitUrl && <a href={gitUrl} className="hover:underline" aria-label={"Source code for " + title}>Source code ↗</a>}
        </div>
      </div>
    </motion.article>
  );
}
