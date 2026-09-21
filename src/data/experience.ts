/** Experience / internship data — add new entries to this array to extend the timeline. */
export interface ExperienceItem {
  organization: string;
  role: string;
  dates: string;
  mentor?: string;
  description: string;
}

export const experiences: ExperienceItem[] = [
  {
    organization: 'CSIR-IITR',
    role: 'Project Intern',
    dates: 'Aug 2025 – Sep 2025',
    mentor: 'Dr. R. ParthaSarthy',
    description:
      'Worked on research-oriented scientific project activities and gained exposure to scientific research workflows.',
  },
  {
    organization: 'IBM',
    role: 'GenAI Intern',
    dates: 'Jul 2025 – Aug 2025',
    description:
      'Explored generative AI through practical projects and applied AI workflows.',
  },
  {
    organization: 'IBM',
    role: 'Web Development Intern',
    dates: 'Jan 2026 – Mar 2026',
    description:
      'Developed web applications using fundamental web technologies and gained practical web-development experience.',
  },
  {
    organization: 'BSIP',
    role: 'Summer Research Intern',
    dates: 'Jun 2026 – Jul 2026',
    mentor: 'Dr. Anju Saxena',
    description:
      'Worked with fossil plants using microscopy, morphological examination and morphometric techniques.',
  },
  {
    organization: 'BSIP',
    role: 'Bioinformatics Research Intern',
    dates: 'Aug 2026 – Present',
    mentor: 'Dr. Niraj Rai',
    description:
      'Applying bioinformatics approaches to biological data analysis.',
  },
];
