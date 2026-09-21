import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { projects } from '@/data/projects';

export function ResearchSection() {
  return (
    <section id="research" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          title="PROJECT / RESEARCH"
          subtitle="Computational biology, bioinformatics, and interdisciplinary research work."
        />

        <div className="mt-20 flex flex-col">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
