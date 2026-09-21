import { useReveal } from '@/hooks/useReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { education } from '@/data/personal';

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="02" title="EDUCATION" />

        <div className="mt-16">
          {education.map((edu, i) => (
            <EducationItem key={i} {...edu} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface EducationItemProps {
  degree: string;
  institution: string;
  period: string;
  delay?: number;
}

function EducationItem({ degree, institution, period, delay = 0 }: EducationItemProps) {
  const { ref } = useReveal<HTMLDivElement>({ delay });

  return (
    <div
      ref={ref}
      className="reveal group relative grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-12 items-center py-10 border-b border-warm-white/10 transition-smooth hover:border-cyan/20"
    >
      {/* Timeline node */}
      <div className="flex items-center gap-4 md:flex-col md:items-start md:w-32">
        <div className="relative flex items-center justify-center w-10 h-10 border border-cyan/30 rounded-sm transition-smooth group-hover:border-cyan group-hover:bg-cyan/5 group-hover:shadow-[0_0_16px_rgba(143,212,184,0.12)]">
          <span className="font-mono text-xs text-cyan">BT</span>
        </div>
        <span className="font-mono text-sm text-cyan-soft md:mt-3">{period}</span>
      </div>

      {/* Degree + institution */}
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-2xl md:text-3xl text-warm-white leading-tight transition-smooth group-hover:text-cyan hover-float">
          {degree}
        </h3>
        <p className="font-sans text-base md:text-lg text-warm-white-dim">
          {institution}
        </p>
      </div>

      {/* Scientific marker */}
      <div className="hidden md:flex items-center gap-3">
        <div className="text-right">
          <div className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase">Status</div>
          <div className="font-mono text-xs text-mint mt-1">In Progress</div>
        </div>
        <span className="w-2 h-2 rounded-full bg-mint animate-pulse-soft" />
      </div>
    </div>
  );
}
