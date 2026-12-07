"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { hasProjectImage, projectStatusLabels, type Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  eager?: boolean;
};

export default function ProjectCard({
  project,
  eager = false,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 1, ease: "easeInOut" }}
      className="group"
    >
      {/* Project image */}
      <Link href={`/build/project/${project.slug}`}>
        <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900">
          {hasProjectImage(project) ? (
            <Image
              src={project.image}
              alt={`${project.title} website screenshot`}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
              <span className="text-xl font-medium tracking-tight text-white sm:text-3xl">
                {project.title}
              </span>
              <span className="font-mono text-xs tracking-widest text-neutral-400">
                {projectStatusLabels[project.status]}
              </span>
              <span className="text-sm text-cyan-200">View project →</span>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />

          {/* Open icon */}
          <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5 text-white" />
          </div>
        </div>
      </Link>

      {/* Project information */}
      <div className="mt-5">
        {project.category && <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">{project.category}{project.year ? ` · ${project.year}` : ""}</p>}
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/build/project/${project.slug}`}>
              <h3 className="text-xl font-medium tracking-tight transition-opacity group-hover:opacity-70">
                {project.title}
              </h3>
            </Link>

            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-neutral-400">
              {projectStatusLabels[project.status]}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-400">
              {project.description}
            </p>
          </div>

          {/* Links */}
          {project.demo && project.demo !== "#" && <div className="flex shrink-0 gap-2">
            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors hover:bg-white/10"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>}
        </div>

        {/* Technologies */}
        {project.technologies.length > 0 && <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400"
            >
              {technology}
            </span>
          ))}
        </div>}
      </div>
    </motion.article>
  );
}
