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
    name: 'TCGA-BRCA RNA-seq Differential Expression Analysis',
    tags: ['R', 'TCGAbiolinks', 'DESeq2', 'Differential Expression'],
    work: 'Analyzed TCGA-BRCA RNA-seq expression data using a reproducible bioinformatics workflow.',
    tools: ['R', 'TCGAbiolinks', 'DESeq2', 'Bioconductor'],
    link: {
      type: 'github',
      url: 'https://github.com/ishitasinghbiocode/TCGA-BRCA-RNA_seq-Differential-Expression',
      label: 'VIEW ON GITHUB',
    },
  },
  {
    number: '02',
    name: 'Evaluating Phytochemicals as Potential Therapeutic Agents Against HIV',
    tags: ['Molecular Docking', 'Drug Discovery', 'ADMET Analysis'],
    work: 'Computational drug-discovery work involving phytochemical screening, molecular docking and ligand analysis.',
    tools: ['PubChem', 'RCSB PDB', 'ADMETlab', 'Discovery Studio', 'AutoDock', 'AutoDock Vina'],
    link: {
      type: 'report',
      url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:c026a717-16bd-4a64-9168-5d211ffe822f',
      label: 'VIEW PROJECT REPORT',
    },
  },
  {
    number: '03',
    name: 'Palaeobotanical Techniques from Fossils to Interpretations',
    tags: ['Palaeobotany', 'Fossil Analysis', 'Geological Interpretation'],
    work: 'Work involving fossil examination, morphology, microscopy, photography and morphometric analysis.',
    tools: [],
    link: {
      type: 'report',
      url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:229049d5-ee7e-41f6-99c8-a4b5639482e3',
      label: 'VIEW PROJECT REPORT',
    },
  },
  {
    number: '04',
    name: 'Car Showroom Database Management System',
    tags: ['SQL', 'MySQL', 'Database Management'],
    work: 'SQL/Python-based database project involving structured data storage, management and retrieval.',
    tools: [],
    link: {
      type: 'report',
      url: 'https://acrobat.adobe.com/id/urn:aaid:sc:AP:fc40dc41-55b7-404b-b0e9-c2eee202c48a',
      label: 'VIEW PROJECT REPORT',
    },
  },
];
