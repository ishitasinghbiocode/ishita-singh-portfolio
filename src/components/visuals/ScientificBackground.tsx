import {
  DNAHelix,
  Chromosome,
  CellStructure,
  MicroscopyCircles,
  MoleculeStructure,
  ChemicalStructure,
  ProteinMesh,
  GenomicSequence,
  AminoAcid,
  BasePairDiagram,
  CellMembrane,
  GeneSymbol,
  BetaSheet,
} from './BiologicalElements';

/**
 * Full-section scientific background layer — deep forest green canvas
 * with subtle biological doodles drifting in boomerang loops.
 * Doodles are distributed organically across the entire page height.
 * Pointer-events: none — purely environmental.
 */
export function ScientificBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Deep forest green gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 20% 0%, #0d3a30 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, #0b2b24 0%, transparent 50%), #0a3028',
        }}
      />

      {/* Subtle scientific grid */}
      <div className="absolute inset-0 sci-grid animate-grid-drift opacity-50" />

      {/* Soft radial glows */}
      <div className="absolute top-[12%] left-[8%] w-[38rem] h-[38rem] radial-glow animate-pulse-soft" />
      <div className="absolute top-[45%] right-[10%] w-[32rem] h-[32rem] radial-mint-glow animate-pulse-soft" style={{ animationDelay: '2.5s' }} />
      <div className="absolute top-[75%] left-[15%] w-[30rem] h-[30rem] radial-glow animate-pulse-soft" style={{ animationDelay: '4s' }} />

      {/* === Boomerang-animated biological doodles — distributed across entire page === */}

      {/* --- Upper region (Intro / About / Education) --- */}

      {/* DNA helix — left side */}
      <div className="absolute top-[4%] left-[1%] w-[13rem] h-[42rem] animate-boom-dna opacity-50 hidden lg:block">
        <DNAHelix opacity={0.11} />
      </div>

      {/* DNA helix — right side, smaller */}
      <div className="absolute top-[38%] right-[2%] w-[8rem] h-[26rem] animate-boom-dna opacity-40 hidden lg:block" style={{ animationDelay: '4s', animationDuration: '21s' }}>
        <DNAHelix opacity={0.09} />
      </div>

      {/* Chromosome — upper right */}
      <div className="absolute top-[8%] right-[16%] animate-boom-chromosome opacity-50 hidden md:block">
        <Chromosome opacity={0.09} />
      </div>

      {/* Chromosome — lower left */}
      <div className="absolute top-[62%] left-[10%] animate-boom-chromosome opacity-40 hidden md:block" style={{ animationDelay: '3s', animationDuration: '18s' }}>
        <Chromosome opacity={0.07} />
      </div>

      {/* Cell — mid-right */}
      <div className="absolute top-[24%] right-[8%] animate-boom-cell opacity-50 hidden md:block">
        <CellStructure opacity={0.09} />
      </div>

      {/* Cell — lower right */}
      <div className="absolute top-[68%] right-[26%] animate-boom-cell opacity-40 hidden md:block" style={{ animationDelay: '6s', animationDuration: '25s' }}>
        <CellStructure opacity={0.07} />
      </div>

      {/* Microscopy circles — upper left */}
      <div className="absolute top-[16%] left-[18%] animate-boom-microscopy opacity-40 hidden md:block">
        <MicroscopyCircles opacity={0.07} />
      </div>

      {/* Microscopy circles — lower center */}
      <div className="absolute top-[88%] left-[42%] animate-boom-microscopy opacity-30 hidden lg:block" style={{ animationDelay: '5s', animationDuration: '28s' }}>
        <MicroscopyCircles opacity={0.06} />
      </div>

      {/* Molecule — mid-left */}
      <div className="absolute top-[42%] left-[5%] animate-boom-molecule opacity-40 hidden md:block">
        <MoleculeStructure opacity={0.09} />
      </div>

      {/* Molecule — upper center-right */}
      <div className="absolute top-[6%] left-[38%] animate-boom-molecule opacity-30 hidden lg:block" style={{ animationDelay: '7s', animationDuration: '23s' }}>
        <MoleculeStructure opacity={0.06} />
      </div>

      {/* Chemical structure — lower left */}
      <div className="absolute top-[78%] left-[20%] animate-boom-chemical opacity-40 hidden md:block">
        <ChemicalStructure opacity={0.08} />
      </div>

      {/* Chemical structure — upper left */}
      <div className="absolute top-[3%] left-[26%] animate-boom-chemical opacity-30 hidden md:block" style={{ animationDelay: '8s', animationDuration: '27s' }}>
        <ChemicalStructure opacity={0.06} />
      </div>

      {/* Protein mesh — mid-right */}
      <div className="absolute top-[48%] right-[20%] animate-boom-protein opacity-40 hidden md:block">
        <ProteinMesh opacity={0.07} />
      </div>

      {/* Protein mesh — far lower */}
      <div className="absolute top-[92%] right-[6%] animate-boom-protein opacity-30 hidden md:block" style={{ animationDelay: '6s', animationDuration: '22s' }}>
        <ProteinMesh opacity={0.05} />
      </div>

      {/* Genomic sequence — faint, drifting */}
      <div className="absolute top-[32%] right-[4%] w-[9rem] animate-boom-nucleotide opacity-30 hidden lg:block">
        <GenomicSequence opacity={0.07} />
      </div>

      {/* === New doodle types — organic placement across all sections === */}

      {/* Amino acid — upper right area (near About) */}
      <div className="absolute top-[20%] right-[28%] animate-boom-amino opacity-40 hidden md:block">
        <AminoAcid opacity={0.08} />
      </div>

      {/* Amino acid — lower left (near Skills) */}
      <div className="absolute top-[82%] left-[8%] animate-boom-amino opacity-35 hidden md:block" style={{ animationDelay: '5s', animationDuration: '19s' }}>
        <AminoAcid opacity={0.06} />
      </div>

      {/* Base-pair diagram — mid-left (near Experience) */}
      <div className="absolute top-[52%] left-[22%] animate-boom-basepair opacity-40 hidden md:block">
        <BasePairDiagram opacity={0.07} />
      </div>

      {/* Base-pair diagram — upper left (near Education) */}
      <div className="absolute top-[30%] left-[32%] animate-boom-basepair opacity-30 hidden lg:block" style={{ animationDelay: '4s', animationDuration: '16s' }}>
        <BasePairDiagram opacity={0.05} />
      </div>

      {/* Cell membrane — lower right (near Volunteer) */}
      <div className="absolute top-[74%] right-[12%] animate-boom-membrane opacity-35 hidden md:block">
        <CellMembrane opacity={0.07} />
      </div>

      {/* Cell membrane — upper left (near Intro/About) */}
      <div className="absolute top-[12%] left-[12%] animate-boom-membrane opacity-30 hidden lg:block" style={{ animationDelay: '6s', animationDuration: '24s' }}>
        <CellMembrane opacity={0.05} />
      </div>

      {/* Gene symbol — mid-center-left (near Projects) */}
      <div className="absolute top-[58%] left-[6%] animate-boom-gene opacity-35 hidden md:block">
        <GeneSymbol opacity={0.07} />
      </div>

      {/* Gene symbol — far upper right (near Contact) */}
      <div className="absolute top-[96%] right-[30%] animate-boom-gene opacity-30 hidden lg:block" style={{ animationDelay: '7s', animationDuration: '25s' }}>
        <GeneSymbol opacity={0.05} />
      </div>

      {/* Beta sheet — mid-right (near Projects) */}
      <div className="absolute top-[64%] right-[16%] animate-boom-betasheet opacity-35 hidden md:block">
        <BetaSheet opacity={0.06} />
      </div>

      {/* Beta sheet — upper center (near Education) */}
      <div className="absolute top-[26%] left-[48%] animate-boom-betasheet opacity-25 hidden lg:block" style={{ animationDelay: '3s', animationDuration: '21s' }}>
        <BetaSheet opacity={0.04} />
      </div>

      {/* Extra DNA helix — far lower left (near Contact) */}
      <div className="absolute top-[88%] left-[3%] w-[7rem] h-[22rem] animate-boom-dna opacity-30 hidden lg:block" style={{ animationDelay: '6s', animationDuration: '24s' }}>
        <DNAHelix opacity={0.07} />
      </div>

      {/* Extra chromosome — far right (near Skills) */}
      <div className="absolute top-[84%] right-[40%] animate-boom-chromosome opacity-30 hidden md:block" style={{ animationDelay: '6s', animationDuration: '20s' }}>
        <Chromosome opacity={0.06} />
      </div>

      {/* Subtle vignette — deep forest green edges */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10, 48, 40, 0.5) 100%)',
        }}
      />
    </div>
  );
}
