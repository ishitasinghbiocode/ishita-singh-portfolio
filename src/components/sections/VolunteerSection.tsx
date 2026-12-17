import { useReveal } from '@/hooks/useReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { volunteerItems } from '@/data/volunteer';

export function VolunteerSection() {
  return (
    <section id="volunteer" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          title="LEADERSHIP & ADDITIONAL EXPERIENCE"
          subtitle="Leadership, professional experience, publications and academic development."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {volunteerItems.map((item, i) => (
            <VolunteerCard key={i} item={item} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface VolunteerCardProps {
  item: typeof volunteerItems[number];
  delay: number;
}

function VolunteerCard({ item, delay }: VolunteerCardProps) {
  const { ref } = useReveal<HTMLDivElement>({ delay });

  return (
    <div
      ref={ref}
      className="reveal group relative flex flex-col gap-4 p-8 border border-warm-white/10 bg-navy-2/40 transition-smooth hover:border-cyan/20 hover-lift"
    >
      {/* Number */}
      <span className="font-display text-4xl text-cyan/20 group-hover:text-cyan/40 transition-smooth">
        {item.number}
      </span>

      {/* Role */}
      <h4 className="font-display text-lg md:text-xl text-warm-white leading-tight transition-smooth group-hover:text-cyan hover-float">
        {item.role}
      </h4>

      {/* Organization */}
      {item.organization && (
        <p className="font-mono text-xs tracking-wider text-mint uppercase">
          {item.organization}
        </p>
      )}

      {/* Dates */}
      {item.dates && (
        <p className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase">
          {item.dates}
        </p>
      )}

      {/* Description */}
      <p className="font-sans text-sm text-warm-white-dim leading-relaxed">
        {item.description}
      </p>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-cyan/0 group-hover:border-cyan/20 transition-smooth" />
    </div>
  );
}
