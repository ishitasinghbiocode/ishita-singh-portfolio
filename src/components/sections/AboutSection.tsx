import { useReveal } from '@/hooks/useReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { aboutText } from '@/data/personal';

export function AboutSection() {
  const { ref: textRef } = useReveal<HTMLDivElement>({ delay: 200 });

  return (
    <section id="about" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="01" title="ABOUT" />

        {/* Centered, compact paragraph */}
        <div className="mt-16 flex flex-col items-center">
          <div ref={textRef} className="reveal relative max-w-2xl text-center">
            {/* Decorative quote mark */}
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-display text-5xl text-cyan/15 leading-none select-none">
              "
            </span>

            <p className="font-sans text-base md:text-lg text-warm-white leading-relaxed text-balance">
              {aboutText}
            </p>

            {/* Bottom marker */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-cyan/25" />
              <span className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase">
                Profile
              </span>
              <span className="h-px w-12 bg-cyan/25" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
