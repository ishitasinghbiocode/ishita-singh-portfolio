import { useReveal } from '@/hooks/useReveal';
import { useParallax } from '@/hooks/useParallax';
import { ImageIcon } from 'lucide-react';

interface ImagePlaceholderProps {
  label: string;
  aspectRatio?: string;
  className?: string;
  revealDirection?: 'up' | 'left' | 'right' | 'scale' | 'fade';
  parallax?: boolean;
  parallaxSpeed?: number;
  delay?: number;
}

/**
 * Reusable image placeholder.
 * Shows a clearly labelled scientific frame where an image will go.
 * When replaced with an actual <img>, the layout stays intact.
 *
 * To replace: swap the placeholder content with an <img src="..." />
 * inside the same container — the frame, aspect ratio, hover zoom,
 * and parallax all continue to work.
 */
export function ImagePlaceholder({
  label,
  aspectRatio = '4 / 3',
  className = '',
  revealDirection = 'up',
  parallax = false,
  parallaxSpeed = 0.15,
  delay = 0,
}: ImagePlaceholderProps) {
  const revealClass =
    revealDirection === 'left'
      ? 'reveal-left'
      : revealDirection === 'right'
        ? 'reveal-right'
        : revealDirection === 'scale'
          ? 'reveal-scale'
          : revealDirection === 'fade'
            ? 'reveal-fade'
            : 'reveal';

  const { ref } = useReveal<HTMLDivElement>({ delay });
  const parallaxRef = useParallax<HTMLDivElement>(parallaxSpeed);

  return (
    <div
      ref={ref}
      className={`reveal ${revealClass} img-zoom-container group relative w-full overflow-hidden border border-cyan-faint bg-navy-2 ${className}`}
      style={{ aspectRatio }}
    >
      {/* Subtle inner grid texture */}
      <div className="absolute inset-0 sci-grid-dense opacity-40" />

      {/* Corner brackets — scientific frame */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-cyan/40 z-10" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-cyan/40 z-10" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-cyan/40 z-10" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-cyan/40 z-10" />

      {/* Center content */}
      <div
        ref={parallax ? parallaxRef : undefined}
        className="placeholder-content absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
      >
        <ImageIcon
          size={28}
          className="text-cyan/40 transition-smooth group-hover:text-cyan/70 group-hover:scale-110"
        />
        <p className="font-mono text-[10px] md:text-xs tracking-wider text-warm-white-muted uppercase leading-relaxed max-w-[90%]">
          {label}
        </p>
      </div>

      {/* Scan line effect on hover */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scan-line transition-opacity duration-500" />

      {/* Hover border highlight */}
      <div className="absolute inset-0 border border-cyan/0 group-hover:border-cyan/20 transition-smooth pointer-events-none" />
    </div>
  );
}
