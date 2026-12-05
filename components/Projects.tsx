"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GithubIcon } from "@/components/BrandIcons";
import { SectionHeading } from "@/components/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/data/projects";
import { githubRepositories } from "@/data/socials";
import { sectionCopy } from "@/data/site";

type Filter = "All" | ProjectFilter;

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightCard
        theme="dark"
        spotlightColor="#e8335d"
        intensity={0.9}
        borderGlow={0.6}
        className="group flex h-full flex-col p-0! transition-transform duration-500 hover:-translate-y-1"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050308] via-[#050308]/25 to-transparent opacity-80" />
          <span className="absolute left-4 top-4 rounded-full border border-accent/40 bg-accent px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            {project.label}
          </span>
          <span className="absolute right-4 top-4 font-heading text-2xl font-semibold text-accent/60 transition-colors duration-500 group-hover:text-accent">
            {String(project.id).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-heading text-lg font-semibold leading-snug tracking-tight">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-brand-400/20 bg-brand-600/10 px-2 py-1 text-[0.68rem] font-medium text-brand-200"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition-colors hover:text-accent"
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
              Code
            </a>
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-brand-300 transition-colors hover:text-brand-200"
              >
                Live demo
              </a>
            ) : (
              <span className="inline-flex items-center gap-1 text-[0.68rem] text-muted/70">
                Open source
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="section-pad relative" aria-labelledby="projects-title">
      <div className="shell">
        <div id="projects-title">
          <SectionHeading
            eyebrow={sectionCopy.projects.eyebrow}
            titleLead={sectionCopy.projects.titleLead}
            titleAccent={sectionCopy.projects.titleAccent}
            description={sectionCopy.projects.description}
          />
        </div>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  active
                    ? "border-accent/60 bg-accent text-white"
                    : "border-line bg-white/[0.03] text-muted hover:border-accent/40 hover:text-foreground"
                }`}
              >
                {category}
                <span className="ml-1.5 text-[0.65rem] opacity-60">
                  {category === "All"
                    ? projects.length
                    : projects.filter((project) => project.category === category).length}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <a
            href={githubRepositories}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            View All Projects
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
