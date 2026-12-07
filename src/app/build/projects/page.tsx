import ProjectGrid from "@/components/build/ProjectGrid";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("All Projects - BUILD | Andy Manantsoa", "Eight applications, systems, prototypes, and experiments by Andy Manantsoa.", "/build/projects");

export default function ProjectsPage() {
  return (
    <div className="min-h-screen px-6 pb-32 pt-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <section className="mb-20 max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
            BUILD / PROJECTS
          </p>

          <h1 className="text-5xl font-medium tracking-tight md:text-7xl">
            Things I&apos;ve built.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-400 md:text-lg">
            A collection of applications, systems, and experiments I&apos;ve designed
            and developed.
          </p>
        </section>

        {/* Projects */}
        <ProjectGrid />
      </div>
    </div>
  );
}
