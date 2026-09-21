import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

interface ContactItemProps {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
  mailto?: boolean;
}

/**
 * Reusable contact item — editorial style link with icon, label, and value.
 */
export function ContactItem({ label, value, href, icon: Icon, external = false, mailto = false }: ContactItemProps) {
  const { ref } = useReveal<HTMLAnchorElement>();
  const ArrowIcon = external ? ArrowUpRight : mailto ? Mail : ArrowUpRight;

  return (
    <a
      ref={ref}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="reveal group flex items-center gap-5 py-6 border-b border-warm-white/10 transition-smooth hover:border-cyan/30"
    >
      <div className="flex items-center justify-center w-12 h-12 border border-cyan/20 rounded-sm text-cyan transition-smooth group-hover:border-cyan group-hover:bg-cyan/5 group-hover:shadow-[0_0_16px_rgba(143,212,184,0.12)]">
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-mono text-[10px] tracking-widest text-warm-white-muted uppercase mb-1">
          {label}
        </p>
        <p className="font-display text-base md:text-lg text-warm-white group-hover:text-cyan transition-smooth truncate">
          {value}
        </p>
      </div>
      <ArrowIcon
        size={16}
        className="text-warm-white-muted group-hover:text-cyan transition-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
      />
    </a>
  );
}
