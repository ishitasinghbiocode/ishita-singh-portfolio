import { useReveal } from '@/hooks/useReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactItem } from '@/components/ui/ContactItem';
import { Github, Linkedin, FileText, Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { socialLinks, emailAddresses } from '@/data/contact';

const iconMap: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  orcid: FileText,
  mail: Mail,
};

export function ContactSection() {
  const { ref: headingRef } = useReveal<HTMLDivElement>();
  const { ref: emailBlockRef } = useReveal<HTMLDivElement>({ delay: 300 });

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 lg:px-12 z-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="07" title="LET'S CONNECT." />

        <div ref={headingRef} className="reveal mt-12 mb-8">
          <p className="font-sans text-base md:text-lg text-warm-white-dim max-w-xl leading-relaxed">
            Open to research collaborations, internships, and conversations about
            computational biology and bioinformatics.
          </p>
        </div>

        {/* Social / profile links */}
        <div className="mt-12">
          {socialLinks.map((link, i) => (
            <ContactItem
              key={i}
              label={link.label}
              value={link.value}
              href={link.href}
              icon={iconMap[link.icon]}
              external={link.external}
              mailto={link.mailto}
            />
          ))}
        </div>

        {/* Unified email block — both emails in one section */}
        <div ref={emailBlockRef} className="reveal mt-8">
          {/* Section subheading */}
          <div className="flex items-center gap-3 mb-2">
            <Mail size={14} className="text-cyan" />
            <span className="font-mono text-[10px] tracking-widest text-cyan uppercase">Email</span>
            <span className="h-px flex-1 bg-cyan/15" />
          </div>

          {emailAddresses.map((email, i) => (
            <ContactItem
              key={i}
              label={email.label}
              value={email.value}
              href={email.href}
              icon={Mail}
              mailto
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-warm-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 border border-cyan/30 rounded-sm text-cyan font-mono text-xs">
              IS
            </span>
            <span className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase">
              Ishita Singh · Bioinformatics & Computational Research
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase">
            © 2026 · All Rights Reserved
          </span>
        </div>
      </div>
    </section>
  );
}
