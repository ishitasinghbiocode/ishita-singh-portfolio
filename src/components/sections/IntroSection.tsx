import { useReveal } from '@/hooks/useReveal';
import { DNAHelix } from '@/components/visuals/BiologicalElements';
import { personalInfo } from '@/data/personal';

export function IntroSection() {
  const { ref: categoryRef } = useReveal<HTMLDivElement>();
  const { ref: nameRef } = useReveal<HTMLDivElement>({ delay: 200 });
  const { ref: titleRef } = useReveal<HTMLDivElement>({ delay: 400 });
  const { ref: taglineRef } = useReveal<HTMLDivElement>({ delay: 600 });
  const { ref: interestsRef } = useReveal<HTMLDivElement>({ delay: 800 });
  const { ref: portraitRef } = useReveal<HTMLDivElement>({ delay: 300 });

  return (
    <section id="intro" className="relative min-h-screen flex items-center pt-24 pb-16 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-9xl w-full grid lg:grid-cols-[1fr_24rem] gap-12 lg:gap-20 items-center">

        {/* Left: editorial text composition */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          {/* Category label */}
          <div ref={categoryRef} className="reveal-fade flex items-center gap-4">
            <span className="h-px w-10 bg-cyan/40" />
            <span className="font-mono text-[10px] md:text-xs tracking-widest text-cyan uppercase">
              {personalInfo.category}
            </span>
          </div>

          {/* Name — very large */}
          <h1 ref={nameRef} className="reveal hover-float font-display font-bold text-warm-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] tracking-tighter">
            {personalInfo.name}
          </h1>

          {/* Title */}
          <div ref={titleRef} className="reveal">
            <p className="font-display text-xl md:text-2xl lg:text-3xl text-warm-white font-medium">
              {personalInfo.title}
            </p>
          </div>

          {/* Tagline — italic */}
          <div ref={taglineRef} className="reveal">
            <p className="font-sans italic text-lg md:text-xl text-warm-white-dim max-w-xl leading-relaxed">
              "{personalInfo.tagline}"
            </p>
          </div>

          {/* Research interests */}
          <div ref={interestsRef} className="reveal mt-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase">
                Research Interests
              </span>
              <span className="h-px flex-1 bg-warm-white/10 max-w-[6rem]" />
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {personalInfo.researchInterests.map((interest, i) => (
                <span
                  key={interest}
                  className="font-mono text-xs md:text-sm text-cyan-soft transition-smooth hover:text-cyan cursor-default"
                  style={{
                    animation: `pulse-soft ${5 + i}s ease-in-out infinite`,
                  }}
                >
                  {interest}
                  {i < personalInfo.researchInterests.length - 1 && (
                    <span className="text-cyan/30 ml-3">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: decorative DNA visual (no image placeholder) */}
        <div ref={portraitRef} className="reveal-scale order-1 lg:order-2 w-full max-w-sm mx-auto lg:mx-0 flex items-center justify-center">
          <div className="relative w-full h-80 flex items-center justify-center">
            <div className="absolute inset-0 opacity-30 animate-boom-dna">
              <DNAHelix opacity={0.15} />
            </div>
            <div className="relative flex flex-col items-center gap-3">
              <span className="font-mono text-[10px] tracking-widest text-cyan/40 uppercase">
                Ishita Singh
              </span>
              <span className="h-px w-16 bg-cyan/25" />
              <span className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase">
                Bioinformatics Researcher
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-mono text-[9px] tracking-widest text-warm-white-muted uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan/40 to-transparent animate-pulse-soft" />
      </div>
    </section>
  );
}
