/**
 * Biological/scientific sketch doodles for the background.
 * All are fine SVG line drawings — off-white / muted green strokes.
 * Each is designed to be wrapped in a boomerang animation container.
 */

const STROKE = '#f3f0e8';
const STROKE_SOFT = '#c9d0c8';
const ACCENT = '#8fd4b8';

/**
 * DNA double helix — fine scientific sketch.
 */
export function DNAHelix({ className = '', opacity = 0.12 }: { className?: string; opacity?: number }) {
  const rungs = Array.from({ length: 24 });

  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      viewBox="0 0 200 600"
      preserveAspectRatio="xMidYMid slice"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {rungs.map((_, i) => {
        const y = 12 + i * 24;
        const phase = (i / rungs.length) * Math.PI * 4;
        const x1 = 100 + Math.sin(phase) * 55;
        const x2 = 100 - Math.sin(phase) * 55;
        const op = 0.25 + Math.abs(Math.sin(phase)) * 0.35;

        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y}
              x2={x2}
              y2={y}
              stroke={i % 2 === 0 ? ACCENT : STROKE_SOFT}
              strokeWidth="1"
              opacity={op * 0.4}
            />
            <circle cx={x1} cy={y} r="2.5" fill={ACCENT} opacity={op * 0.5} />
            <circle cx={x2} cy={y} r="2.5" fill={STROKE_SOFT} opacity={op * 0.4} />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Chromosome — X-shaped with bands, scientific sketch style.
 */
export function Chromosome({ className = '', opacity = 0.1 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="120"
      height="160"
      viewBox="0 0 120 160"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Four arms of the chromosome */}
      <path d="M60 80 L15 20" stroke={STROKE_SOFT} strokeWidth="2" opacity="0.5" />
      <path d="M60 80 L105 20" stroke={STROKE_SOFT} strokeWidth="2" opacity="0.5" />
      <path d="M60 80 L15 140" stroke={STROKE_SOFT} strokeWidth="2" opacity="0.5" />
      <path d="M60 80 L105 140" stroke={STROKE_SOFT} strokeWidth="2" opacity="0.5" />

      {/* Centromere */}
      <circle cx="60" cy="80" r="5" stroke={ACCENT} strokeWidth="1.5" fill="none" opacity="0.5" />

      {/* Band markers */}
      <line x1="35" y1="45" x2="50" y2="35" stroke={ACCENT} strokeWidth="1" opacity="0.3" />
      <line x1="70" y1="35" x2="85" y2="45" stroke={ACCENT} strokeWidth="1" opacity="0.3" />
      <line x1="35" y1="115" x2="50" y2="125" stroke={ACCENT} strokeWidth="1" opacity="0.3" />
      <line x1="70" y1="125" x2="85" y2="115" stroke={ACCENT} strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

/**
 * Cell — membrane circle with nucleus and organelles, microscopy sketch.
 */
export function CellStructure({ className = '', opacity = 0.1 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="180"
      height="180"
      viewBox="0 0 180 180"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Cell membrane */}
      <circle cx="90" cy="90" r="75" stroke={STROKE_SOFT} strokeWidth="1.5" opacity="0.4" />
      <circle cx="90" cy="90" r="70" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.2" />

      {/* Nucleus */}
      <circle cx="85" cy="80" r="25" stroke={ACCENT} strokeWidth="1.5" opacity="0.4" />
      <circle cx="82" cy="77" r="6" fill={ACCENT} opacity="0.15" />

      {/* Organelles — small sketches */}
      <ellipse cx="120" cy="100" rx="12" ry="6" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.25" transform="rotate(30 120 100)" />
      <ellipse cx="60" cy="115" rx="10" ry="5" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.2" transform="rotate(-20 60 115)" />
      <circle cx="110" cy="130" r="5" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.2" />
      <circle cx="50" cy="60" r="4" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.2" />

      {/* Microscopy crosshairs */}
      <line x1="90" y1="10" x2="90" y2="25" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.15" />
      <line x1="90" y1="155" x2="90" y2="170" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.15" />
      <line x1="10" y1="90" x2="25" y2="90" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.15" />
      <line x1="155" y1="90" x2="170" y2="90" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.15" />
    </svg>
  );
}

/**
 * Microscopy circles — concentric rings, field-of-view style.
 */
export function MicroscopyCircles({ className = '', opacity = 0.08 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="200"
      height="200"
      viewBox="0 0 200 200"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.3" />
      <circle cx="100" cy="100" r="70" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.2" />
      <circle cx="100" cy="100" r="50" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.15" />
      <circle cx="100" cy="100" r="30" stroke={ACCENT} strokeWidth="0.5" opacity="0.2" />

      {/* Scale markers */}
      <line x1="100" y1="95" x2="100" y2="105" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.2" />
      <line x1="95" y1="100" x2="105" y2="100" stroke={STROKE_SOFT} strokeWidth="0.5" opacity="0.2" />

      {/* Small particles inside */}
      <circle cx="130" cy="85" r="3" fill={ACCENT} opacity="0.15" />
      <circle cx="75" cy="120" r="2" fill={STROKE_SOFT} opacity="0.1" />
      <circle cx="110" cy="130" r="2.5" fill={STROKE_SOFT} opacity="0.1" />
    </svg>
  );
}

/**
 * Molecular structure — nodes and bonds, chemistry sketch.
 */
export function MoleculeStructure({ className = '', opacity = 0.1 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="180"
      height="180"
      viewBox="0 0 180 180"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      <g stroke={STROKE_SOFT} strokeWidth="1" opacity="0.4">
        <line x1="90" y1="35" x2="55" y2="70" />
        <line x1="55" y1="70" x2="70" y2="115" />
        <line x1="70" y1="115" x2="115" y2="115" />
        <line x1="115" y1="115" x2="130" y2="70" />
        <line x1="130" y1="70" x2="90" y2="35" />
        <line x1="90" y1="35" x2="90" y2="10" />
        <line x1="115" y1="115" x2="145" y2="145" />
        <line x1="70" y1="115" x2="40" y2="145" />
      </g>
      <g fill={ACCENT} opacity="0.3">
        <circle cx="90" cy="35" r="4" />
        <circle cx="55" cy="70" r="3" />
        <circle cx="70" cy="115" r="3" />
        <circle cx="115" cy="115" r="4" />
        <circle cx="130" cy="70" r="3" />
        <circle cx="90" cy="10" r="2.5" />
        <circle cx="145" cy="145" r="2.5" />
        <circle cx="40" cy="145" r="2.5" />
      </g>
    </svg>
  );
}

/**
 * Chemical structure — hexagonal benzene ring with bonds.
 */
export function ChemicalStructure({ className = '', opacity = 0.1 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="160"
      height="160"
      viewBox="0 0 160 160"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Hexagonal ring */}
      <polygon
        points="80,20 130,50 130,110 80,140 30,110 30,50"
        stroke={STROKE_SOFT}
        strokeWidth="1.5"
        fill="none"
        opacity="0.4"
      />
      {/* Inner double-bond hints */}
      <line x1="80" y1="28" x2="122" y2="54" stroke={ACCENT} strokeWidth="0.8" opacity="0.25" />
      <line x1="122" y1="106" x2="80" y2="132" stroke={ACCENT} strokeWidth="0.8" opacity="0.25" />
      <line x1="38" y1="106" x2="38" y2="54" stroke={ACCENT} strokeWidth="0.8" opacity="0.25" />

      {/* External bonds */}
      <line x1="130" y1="50" x2="150" y2="38" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.3" />
      <line x1="30" y1="110" x2="10" y2="122" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.3" />
      <line x1="80" y1="140" x2="80" y2="155" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.3" />

      {/* Labels — subtle */}
      <text x="150" y="35" fontSize="8" fill={STROKE_SOFT} opacity="0.2" fontFamily="monospace">R</text>
      <text x="3" y="130" fontSize="8" fill={STROKE_SOFT} opacity="0.2" fontFamily="monospace">OH</text>
    </svg>
  );
}

/**
 * Protein structure — alpha-helix ribbon sketch.
 */
export function ProteinMesh({ className = '', opacity = 0.08 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="160"
      height="160"
      viewBox="0 0 160 160"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 80 Q 40 30, 60 80 T 100 80 T 140 80"
        stroke={ACCENT}
        strokeWidth="1.5"
        fill="none"
        opacity="0.35"
      />
      <path
        d="M20 90 Q 40 40, 60 90 T 100 90 T 140 90"
        stroke={STROKE_SOFT}
        strokeWidth="1"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M20 70 Q 40 20, 60 70 T 100 70 T 140 70"
        stroke={STROKE_SOFT}
        strokeWidth="0.8"
        fill="none"
        opacity="0.2"
      />

      {/* Residue dots */}
      {[20, 40, 60, 80, 100, 120, 140].map((x) => (
        <circle key={x} cx={x} cy={80} r="2" fill={ACCENT} opacity="0.2" />
      ))}
    </svg>
  );
}

/**
 * Genomic sequence — staggered base-pair letters, like a sequence read.
 */
export function GenomicSequence({ className = '', opacity = 0.08 }: { className?: string; opacity?: number }) {
  const bases = ['A', 'T', 'G', 'C', 'A', 'T', 'C', 'G'];
  return (
    <div
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      <div className="font-mono text-[10px] leading-relaxed tracking-widest">
        {Array.from({ length: 6 }).map((_, r) => (
          <div key={r} className="flex justify-between" style={{ opacity: 0.4 + (r % 2) * 0.15 }}>
            {Array.from({ length: 10 }).map((_, c) => (
              <span
                key={c}
                className="text-warm-white-dim"
                style={{
                  animation: `nucleotide-pulse ${5 + (r + c) % 3}s ease-in-out infinite`,
                  animationDelay: `${(r * 0.3 + c * 0.15)}s`,
                }}
              >
                {bases[(r * 10 + c) % 4]}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Nucleotide pattern — kept for backward compatibility (About section).
 */
export function NucleotidePattern({ className = '', opacity = 0.06 }: { className?: string; opacity?: number }) {
  return <GenomicSequence className={className} opacity={opacity} />;
}

/**
 * Amino acid structure — general amino acid backbone sketch.
 */
export function AminoAcid({ className = '', opacity = 0.09 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="100"
      height="100"
      viewBox="0 0 100 100"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Central alpha carbon */}
      <circle cx="50" cy="50" r="3" fill={ACCENT} opacity="0.3" />

      {/* Bonds to 4 groups */}
      <line x1="50" y1="50" x2="50" y2="20" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.35" />
      <line x1="50" y1="50" x2="80" y2="55" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.35" />
      <line x1="50" y1="50" x2="25" y2="60" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.35" />
      <line x1="50" y1="50" x2="50" y2="78" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.35" />

      {/* Amino group NH2 */}
      <text x="42" y="16" fontSize="8" fill={STROKE_SOFT} opacity="0.3" fontFamily="monospace">NH₂</text>
      {/* Carboxyl COOH */}
      <text x="72" y="60" fontSize="8" fill={STROKE_SOFT} opacity="0.3" fontFamily="monospace">COOH</text>
      {/* R side chain */}
      <text x="15" y="66" fontSize="8" fill={STROKE_SOFT} opacity="0.3" fontFamily="monospace">R</text>
      {/* H */}
      <text x="45" y="90" fontSize="8" fill={STROKE_SOFT} opacity="0.3" fontFamily="monospace">H</text>
    </svg>
  );
}

/**
 * Base-pair diagram — A-T base pair with hydrogen bond dashes.
 */
export function BasePairDiagram({ className = '', opacity = 0.08 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Left base (Adenine — simplified pentagon+hexagon) */}
      <polygon points="30,20 45,30 40,50 20,50 15,30" stroke={STROKE_SOFT} strokeWidth="1" fill="none" opacity="0.3" />
      {/* Right base (Thymine — simplified hexagon) */}
      <polygon points="75,25 105,25 110,45 95,60 80,45" stroke={STROKE_SOFT} strokeWidth="1" fill="none" opacity="0.3" />

      {/* Hydrogen bonds — dashed lines */}
      <line x1="45" y1="35" x2="75" y2="35" stroke={ACCENT} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.25" />
      <line x1="42" y1="45" x2="78" y2="45" stroke={ACCENT} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.25" />

      {/* Sugar backbone hints */}
      <line x1="20" y1="20" x2="10" y2="15" stroke={STROKE_SOFT} strokeWidth="0.8" opacity="0.2" />
      <line x1="100" y1="25" x2="112" y2="20" stroke={STROKE_SOFT} strokeWidth="0.8" opacity="0.2" />

      {/* Labels */}
      <text x="28" y="42" fontSize="7" fill={STROKE_SOFT} opacity="0.25" fontFamily="monospace">A</text>
      <text x="88" y="42" fontSize="7" fill={STROKE_SOFT} opacity="0.25" fontFamily="monospace">T</text>
    </svg>
  );
}

/**
 * Cell membrane — phospholipid bilayer sketch.
 */
export function CellMembrane({ className = '', opacity = 0.07 }: { className?: string; opacity?: number }) {
  const heads = Array.from({ length: 7 });
  return (
    <svg
      className={className}
      width="160"
      height="100"
      viewBox="0 0 160 100"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Top layer — heads */}
      {heads.map((_, i) => {
        const x = 12 + i * 22;
        return (
          <g key={i}>
            <circle cx={x} cy="20" r="5" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.3" />
            <line x1={x} y1="25" x2={x - 4} y2="40" stroke={STROKE_SOFT} strokeWidth="0.8" opacity="0.2" />
            <line x1={x} y1="25" x2={x + 4} y2="40" stroke={STROKE_SOFT} strokeWidth="0.8" opacity="0.2" />
          </g>
        );
      })}
      {/* Bottom layer — heads (inverted) */}
      {heads.map((_, i) => {
        const x = 12 + i * 22;
        return (
          <g key={`b-${i}`}>
            <circle cx={x} cy="80" r="5" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.3" />
            <line x1={x} y1="75" x2={x - 4} y2="60" stroke={STROKE_SOFT} strokeWidth="0.8" opacity="0.2" />
            <line x1={x} y1="75" x2={x + 4} y2="60" stroke={STROKE_SOFT} strokeWidth="0.8" opacity="0.2" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Gene / plasmid symbol — circular DNA map with markers.
 */
export function GeneSymbol({ className = '', opacity = 0.08 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Circular plasmid */}
      <circle cx="60" cy="60" r="45" stroke={STROKE_SOFT} strokeWidth="1.5" fill="none" opacity="0.3" />

      {/* Gene markers — arcs */}
      <path d="M 60 15 A 45 45 0 0 1 100 50" stroke={ACCENT} strokeWidth="3" fill="none" opacity="0.2" />
      <path d="M 100 70 A 45 45 0 0 1 70 100" stroke={STROKE_SOFT} strokeWidth="2" fill="none" opacity="0.15" />
      <path d="M 30 95 A 45 45 0 0 1 15 60" stroke={ACCENT} strokeWidth="2" fill="none" opacity="0.18" />

      {/* Restriction sites — tick marks */}
      <line x1="60" y1="15" x2="60" y2="8" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.2" />
      <line x1="100" y1="50" x2="107" y2="48" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.2" />
      <line x1="70" y1="100" x2="72" y2="107" stroke={STROKE_SOFT} strokeWidth="1" opacity="0.2" />

      {/* Origin marker */}
      <circle cx="60" cy="60" r="3" fill={ACCENT} opacity="0.2" />
    </svg>
  );
}

/**
 * Protein beta-sheet — arrow-style secondary structure sketch.
 */
export function BetaSheet({ className = '', opacity = 0.07 }: { className?: string; opacity?: number }) {
  return (
    <svg
      className={className}
      width="140"
      height="80"
      viewBox="0 0 140 80"
      style={{ opacity }}
      fill="none"
      aria-hidden="true"
    >
      {/* Beta strand 1 — arrow shape */}
      <path d="M10 20 L90 20 L90 15 L100 25 L90 35 L90 30 L10 30 Z" stroke={STROKE_SOFT} strokeWidth="1" fill="none" opacity="0.25" />
      {/* Beta strand 2 — opposite direction */}
      <path d="M40 55 L120 55 L120 50 L130 60 L120 70 L120 65 L40 65 Z" stroke={STROKE_SOFT} strokeWidth="1" fill="none" opacity="0.25" />

      {/* Hydrogen bond dashes between strands */}
      <line x1="30" y1="30" x2="30" y2="55" stroke={ACCENT} strokeWidth="0.6" strokeDasharray="2 3" opacity="0.2" />
      <line x1="60" y1="30" x2="60" y2="55" stroke={ACCENT} strokeWidth="0.6" strokeDasharray="2 3" opacity="0.2" />
      <line x1="90" y1="30" x2="90" y2="55" stroke={ACCENT} strokeWidth="0.6" strokeDasharray="2 3" opacity="0.2" />
    </svg>
  );
}
