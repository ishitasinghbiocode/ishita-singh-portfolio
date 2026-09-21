/** Skills data — add new categories or skills to extend this section. */
export interface SkillCategoryData {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategoryData[] = [
  {
    title: 'PROGRAMMING',
    skills: ['Python', 'C', 'C++', 'Perl', 'SQL'],
  },
  {
    title: 'BIOINFORMATICS',
    skills: ['Biological Databases', 'Molecular Docking', 'Drug Discovery', 'ADMET Analysis'],
  },
  {
    title: 'TOOLS',
    skills: [
      'R',
      'TCGAbiolinks',
      'DESeq2',
      'AutoDock',
      'AutoDock Vina',
      'Discovery Studio',
      'RCSB PDB',
      'PubChem',
      'ADMETlab',
    ],
  },
  {
    title: 'DATABASES',
    skills: ['MySQL', 'Microsoft Access'],
  },
];
