import { useReveal } from '@/hooks/useReveal';

interface SkillCategoryProps {
  title: string;
  skills: string[];
  delay?: number;
}

/**
 * Reusable skill category — typography-based, not card-based.
 * Shows a category label and a list of skills separated by middots.
 */
export function SkillCategory({ title, skills, delay = 0 }: SkillCategoryProps) {
  const { ref } = useReveal<HTMLDivElement>({ delay });

  return (
    <div ref={ref} className="reveal group">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse-soft" />
        <h4 className="font-mono text-xs tracking-widest text-cyan uppercase">{title}</h4>
        <span className="flex-1 h-px bg-gradient-to-r from-cyan/20 to-transparent" />
      </div>
      <p className="font-display text-lg md:text-xl text-warm-white leading-relaxed">
        {skills.map((skill, i) => (
          <span key={skill}>
            <span className="transition-smooth hover:text-cyan cursor-default">{skill}</span>
            {i < skills.length - 1 && <span className="text-cyan/40 mx-2">·</span>}
          </span>
        ))}
      </p>
    </div>
  );
}
