import { useReveal } from '@/hooks/useReveal';
import { ArrowRight } from 'lucide-react';
import type { ProjectItem as ProjectItemType } from '@/data/projects';

interface ProjectCardProps {
  project: ProjectItemType;
}

/**
 * Reusable project / research entry — text-only editorial portfolio item.
 * No images or image placeholders. Pure typography, metadata, dividers, links.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const { ref } = useReveal<HTMLDivElement>();

  const linkLabel = project.link?.type === 'github' ? 'VIEW PROJECT' : 'VIEW REPORT';

  return (
    <article ref={ref} className="reveal group">
      <div className="flex flex-col gap-5 py-8 md:py-10 border-b border-warm-white/10 transition-smooth group-hover:border-cyan/25">
        {/* Top row: number + tags */}
        <div className="flex items-start justify-between gap-6">
          {/* Project number */}
          <span className="font-mono text-sm md:text-base text-cyan tabular-nums tracking-wider transition-smooth group-hover:translate-x-1 group-hover:text-cyan-soft">
            {project.number}
          </span>

          {/* Tag metadata */}
          <div className="flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1">
            {project.tags.map((tag, i) => (
              <span key={tag} className="font-mono text-[10px] md:text-xs tracking-wider text-warm-white-muted uppercase">
                {tag}
                {i < project.tags.length - 1 && <span className="text-cyan/30 ml-2.5">·</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Project name — large, refined */}
        <h3 className="font-display text-xl md:text-2xl lg:text-3xl text-warm-white leading-tight tracking-tight text-balance max-w-3xl hover-float">
          {project.name}
        </h3>

        {/* Description */}
        <p className="font-sans text-sm md:text-base text-warm-white-dim leading-relaxed max-w-2xl">
          {project.work}
        </p>

        {/* Link — text-based with arrow */}
        {project.link && (
          <a
            href={project.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-cyan transition-smooth hover:text-cyan-soft w-fit"
          >
            <span className="border-b border-cyan/30 pb-0.5 transition-smooth group-hover/link:border-cyan">
              {linkLabel}
            </span>
            <ArrowRight
              size={13}
              className="transition-smooth group-hover/link:translate-x-1"
            />
          </a>
        )}
      </div>
    </article>
  );
}
