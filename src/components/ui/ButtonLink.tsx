import { ArrowUpRight, ExternalLink, Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: LucideIcon;
  external?: boolean;
  mailto?: boolean;
  className?: string;
}

/**
 * Reusable button / link component.
 * - primary: cyan border + glow on hover
 * - secondary: mint border
 * - ghost: subtle text + arrow
 */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  icon: Icon,
  external = false,
  mailto = false,
  className = '',
}: ButtonLinkProps) {
  const base =
    'group inline-flex items-center gap-2.5 px-6 py-3.5 font-mono text-xs tracking-wider uppercase transition-smooth border hover-lift';

  const variants = {
    primary:
      'border-cyan/30 text-cyan hover:border-cyan hover:bg-cyan/5 hover:shadow-[0_0_24px_rgba(143,212,184,0.12)]',
    secondary:
      'border-mint/30 text-mint hover:border-mint hover:bg-mint/5 hover:shadow-[0_0_24px_rgba(168,230,207,0.08)]',
    ghost:
      'border-transparent text-warm-white-dim hover:text-cyan hover:border-cyan/20 px-4',
  };

  const defaultIcon = external ? ExternalLink : mailto ? Mail : ArrowUpRight;
  const ActualIcon = Icon ?? defaultIcon;

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      <ActualIcon
        size={14}
        className="transition-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
