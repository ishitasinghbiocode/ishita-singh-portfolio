import { useReveal } from '@/hooks/useReveal';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

/**
 * Reusable section heading — editorial style with index number, title, and optional subtitle.
 */
export function SectionHeading({ index, title, subtitle, align = 'left' }: SectionHeadingProps) {
  const { ref } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'}`}
    >
      <div className={`flex items-center gap-4 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="font-mono text-xs tracking-widest text-cyan">{index}</span>
        <span className="h-px w-12 bg-cyan/30" />
      </div>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-warm-white tracking-tight text-balance hover-float">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-base md:text-lg text-warm-white-muted max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
