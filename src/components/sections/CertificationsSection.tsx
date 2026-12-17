import { useReveal } from '@/hooks/useReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { certifications } from '@/data/certifications';

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="08" title="CERTIFICATIONS" subtitle="Professional learning and industry-recognised job simulations." />
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {certifications.map((item, i) => <CertificationCard key={item.number} item={item} delay={i * 150} />)}
        </div>
      </div>
    </section>
  );
}

function CertificationCard({ item, delay }: { item: typeof certifications[number]; delay: number }) {
  const { ref } = useReveal<HTMLDivElement>({ delay });
  return (
    <article ref={ref} className="reveal group relative flex flex-col gap-4 p-8 border border-warm-white/10 bg-navy-2/40 transition-smooth hover:border-cyan/20 hover-lift">
      <span className="font-display text-4xl text-cyan/20 group-hover:text-cyan/40 transition-smooth">{item.number}</span>
      <h3 className="font-display text-lg md:text-xl text-warm-white leading-tight transition-smooth group-hover:text-cyan">{item.title}</h3>
      <p className="font-mono text-xs tracking-wider text-mint uppercase">{item.issuer}</p>
      <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-cyan/0 group-hover:border-cyan/20 transition-smooth" />
    </article>
  );
}
