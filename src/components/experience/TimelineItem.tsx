import { useReveal } from '@/hooks/useReveal';
import type { ExperienceItem as ExperienceItemType } from '@/data/experience';

interface TimelineItemProps {
  item: ExperienceItemType;
  index: number;
  isLast: boolean;
}

/**
 * Reusable experience timeline item.
 * Alternates layout on desktop; stacks on mobile.
 */
export function TimelineItem({ item, index, isLast }: TimelineItemProps) {
  const { ref } = useReveal<HTMLDivElement>();
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="reveal relative grid md:grid-cols-2 gap-8 md:gap-16"
    >
      {/* Timeline line + node */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 -translate-x-1/2 md:-translate-x-px">
        {!isLast && <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-cyan/30 via-cyan/15 to-transparent" />}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-cyan bg-navy z-10 transition-smooth hover:scale-125 hover:shadow-[0_0_12px_rgba(143,212,184,0.3)]" />
      </div>

      {/* Content — alternates left/right on desktop */}
      <div className={`pl-12 md:pl-0 ${isEven ? 'md:text-right md:pr-16' : 'md:col-start-2 md:pl-16'}`}>
        <div className="group">
          {/* Organization */}
          <h3 className="font-display text-2xl md:text-3xl text-warm-white leading-tight transition-smooth group-hover:text-cyan hover-float">
            {item.organization}
          </h3>

          {/* Role */}
          <p className="font-sans text-base md:text-lg text-cyan-soft mt-1">{item.role}</p>

          {/* Dates */}
          <p className="font-mono text-xs tracking-wider text-warm-white-muted mt-2 uppercase">
            {item.dates}
          </p>

          {/* Mentor */}
          {item.mentor && (
            <p className={`font-mono text-xs text-mint mt-2 ${isEven ? 'md:text-right' : ''}`}>
              <span className="text-warm-white-muted">Mentor: </span>
              {item.mentor}
            </p>
          )}

          {/* Description */}
          <p className={`font-sans text-sm md:text-base text-warm-white-dim mt-4 leading-relaxed max-w-md ${isEven ? 'md:ml-auto' : ''}`}>
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
