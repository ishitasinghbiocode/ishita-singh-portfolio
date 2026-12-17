/** Project / research data — add new entries to this array to add projects. */
export interface ProjectItem {
  number: string;
  name: string;
  tags: string[];
  work: string;
  tools: string[];
  link?: {
    type: 'github' | 'report';
    url: string;
    label: string;
  };
}

export const projects: ProjectItem[] = [
  {
    number: '01',
    name: 'Evaluating Phytochemicals as Potential Therapeutic Agents Against HIV',
    tags: ['Computational Drug Discovery', 'Molecular Docking', 'ADMET'],
    work: 'Investigated plant-derived compounds as potential therapeutic candidates, using PubChem compound information and computer-aided approaches to examine molecular docking, ADMET properties and protein–ligand interactions.',
    tools: ['PubChem', 'AutoDock', 'AutoDock Vina', 'Discovery Studio'],
    link: {
      type: 'report',
      url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:c026a717-16bd-4a64-9168-5d211ffe822f',
      label: 'VIEW PROJECT REPORT',
    },
  },
  {
    number: '02',
    name: 'Swasthya Sathi — Bilingual Health Awareness Platform',
    tags: ['Digital Health', 'Public Health', 'Under Development'],
    work: 'Conceptualised a Hindi- and English-language health-awareness platform with a curated library of trusted public-health information, guided health-claim checking, awareness quizzes and basic rule-based symptom guidance.',
    tools: ['Health Information Curation', 'Evidence-Based Resources', 'Bilingual Content'],
    link: {
      type: 'report',
      url: 'https://vermillion-kitsune-8dfa91.netlify.app/',
      label: 'VIEW LIVE PLATFORM',
    },
  },
  {
    number: '03',
    name: 'Breast Cancer Gene Expression and Biomarker Analysis',
    tags: ['Gene Expression', 'Biomarker Analysis', 'Cancer Bioinformatics'],
    work: 'Investigating breast cancer gene-expression profiles and potential biomarkers using publicly available resources and datasets, including TCGA-BRCA, GEO, GTEx and cBioPortal, with R and Bioconductor tools.',
    tools: ['R', 'Bioconductor', 'TCGA-BRCA', 'GEO', 'GTEx', 'cBioPortal'],
    link: {
      type: 'github',
      url: 'https://github.com/ishitasinghbiocode/TCGA-BRCA-RNA_seq-Differential-Expression',
      label: 'VIEW ON GITHUB',
    },
  },
  {
    number: '04',
    name: 'Machine Learning-Based Protein / Enzyme Classification',
    tags: ['Machine Learning', 'Protein Analysis', 'Random Forest'],
    work: 'Explored machine-learning approaches for enzyme classification using protein information sourced from UniProt; constructed a Random Forest classifier using a 425-dimensional dataset, initially achieving 43.59% class-prediction accuracy.',
    tools: ['UniProt', 'Random Forest', 'Machine Learning'],
    link: {
      type: 'github',
      url: 'https://github.com/ishitasinghbiocode/Protein_Function_Prediction',
      label: 'VIEW ON GITHUB',
    },
  },
];
