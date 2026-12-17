/** Experience / internship data — displayed in the existing experience timeline. */
export interface ExperienceItem {
  organization: string;
  role: string;
  dates: string;
  mentor?: string;
  description: string;
}

export const experiences: ExperienceItem[] = [
  {
    organization: 'Birbal Sahni Institute of Palaeosciences (BSIP), Lucknow',
    role: 'Research Intern — Ancient DNA / Palaeopathogen Bioinformatics',
    dates: '1 Sep 2026 – 16 Dec 2026',
    mentor: 'Dr. Niraj Rai',
    description:
      'Gained practical exposure to computational approaches in ancient DNA and palaeopathogen research, including FASTQ sequence-data handling and quality assessment, reference-based mapping concepts, ancient DNA damage patterns, authentication and downstream analysis.',
  },
  {
    organization: 'Birbal Sahni Institute of Palaeosciences (BSIP), Lucknow',
    role: 'Summer Research Intern — Palaeobotany',
    dates: '1 Jun 2026 – 15 Jul 2026',
    mentor: 'Dr. Anju Saxena',
    description:
      'Received training in fossil excavation, curation and analysis; explored Gondwana flora, Lower Gondwana and Permian seed fossils under supervision.',
  },
  {
    organization: 'VS Kart',
    role: 'Graphic Design Intern',
    dates: '5 Jan 2026 – 4 Mar 2026',
    description:
      'Contributed to graphic design and visual communication work.',
  },
  {
    organization: 'CSIR–Indian Institute of Toxicology Research (CSIR-IITR), Lucknow',
    role: 'Project Intern — Computational Screening of Phytochemicals',
    dates: '1 Aug 2025 – 1 Sep 2025',
    mentor: 'Dr. R. Parthasarathi',
    description:
      'Explored computer-aided drug discovery using bio- and cheminformatics resources including PubChem, molecular docking, ADMET profiling and protein–ligand interaction analysis.',
  },
  {
    organization: 'IBM (PBEL)',
    role: 'Web Development Intern',
    dates: '18 Jul 2025 – 3 Aug 2025',
    description:
      'Completed a web development internship through the IBM PBEL programme.',
  },
  {
    organization: 'IBM (PBEL)',
    role: 'Generative AI Intern',
    dates: '23 Jun 2025 – 23 Jul 2025',
    description:
      'Completed a Generative AI internship through the IBM PBEL programme.',
  },
];
