export interface PublicationItem {
  number: string;
  title: string;
  organization: string;
  description: string;
}

export const publications: PublicationItem[] = [
  {
    number: '01',
    title: 'Growing Up and Losing',
    organization: 'Anthology · Featured on Amazon',
    description: 'Contributed as an author to this published anthology.',
  },
  {
    number: '02',
    title: 'Be My Valentine',
    organization: 'Anthology · Featured on Amazon',
    description: 'Contributed as an author to this published anthology.',
  },
  {
    number: '03',
    title: 'Artificial Intelligence and Bioinformatics in Breast Cancer',
    organization: 'Forthcoming Book Chapter · IIP Series',
    description: 'Co-authored a chapter on machine-learning-based discovery of gene-expression biomarkers with Aaira Ahmed, Mansi Anand and Mantasha Khan. Submitted to IIP Series and undergoing revisions; publication is pending.',
  },
];
