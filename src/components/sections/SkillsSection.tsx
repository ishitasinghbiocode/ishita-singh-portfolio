import { SectionHeading } from '@/components/ui/SectionHeading';
import { SkillCategory } from '@/components/ui/SkillCategory';
import { skillCategories } from '@/data/skills';

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="06"
          title="SKILLS"
          subtitle="Programming, bioinformatics, and computational tools."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-12 md:gap-16">
          {skillCategories.map((category, i) => (
            <SkillCategory
              key={category.title}
              title={category.title}
              skills={category.skills}
              delay={i * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
