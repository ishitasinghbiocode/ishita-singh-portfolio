import { SectionHeading } from '@/components/ui/SectionHeading';
import { TimelineItem } from '@/components/experience/TimelineItem';
import { experiences } from '@/data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="03" title="EXPERIENCE" />

        {/* Timeline */}
        <div className="mt-20 flex flex-col gap-16 md:gap-24">
          {experiences.map((item, i) => (
            <TimelineItem
              key={`${item.organization}-${i}`}
              item={item}
              index={i}
              isLast={i === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
