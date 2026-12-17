/** Skills data — grouped to reflect current learning and research exposure. */
export interface SkillCategoryData {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategoryData[] = [
  {
    title: 'PROGRAMMING & DATA ANALYSIS',
    skills: ['Python (Beginner)', 'R (Beginner)', 'SQL (Basic)'],
  },
  {
    title: 'BIOINFORMATICS & COMPUTATIONAL BIOLOGY',
    skills: [
      'Biological Database Exploration',
      'Gene-Expression Analysis',
      'Protein / Enzyme Classification',
      'Molecular Docking',
      'ADMET Workflows',
    ],
  },
  {
    title: 'SEQUENCE ANALYSIS TOOLS',
    skills: ['FastQC', 'BWA', 'SAMtools', 'AdapterRemoval', 'fastp', 'mapDamage'],
  },
  {
    title: 'RESEARCH TOOLS & RESOURCES',
    skills: [
      'PubChem',
      'UniProt',
      'R / Bioconductor',
      'AutoDock',
      'AutoDock Vina',
      'Discovery Studio',
    ],
  },
  {
    title: 'RESEARCH COMPETENCIES',
    skills: [
      'Scientific Literature Review',
      'Research Documentation',
      'Biological Data Interpretation',
      'Scientific Writing',
      'Analytical Thinking',
      'Problem-Solving',
      'Communication & Teamwork',
      'Interdisciplinary Collaboration',
    ],
  },
];
