/** Leadership, volunteering and additional experience data. */
export interface VolunteerItem {
  number: string;
  role: string;
  organization?: string;
  dates?: string;
  description: string;
}

export const volunteerItems: VolunteerItem[] = [
  {
    number: '01',
    role: 'Placement Coordinator',
    organization: 'Department of Bioinformatics, AKTU',
    dates: 'Aug 2026 – Present',
    description:
      'Coordinate placement-related communication and activities; facilitate communication between students, faculty and placement representatives, and support career initiatives and student engagement.',
  },
  {
    number: '02',
    role: 'Digital Communication Manager',
    organization: 'CARENEST FOUNDATION',
    dates: 'Jan 2025 – Present',
    description:
      'Contribute to organisational digital communication, content development, outreach and online engagement.',
  },
  {
    number: '03',
    role: 'Web Development Internship',
    organization: 'IBM (PBEL)',
    dates: '18 Jul 2025 – 3 Aug 2025',
    description: 'Completed a web development internship through the IBM PBEL programme.',
  },
  {
    number: '04',
    role: 'Generative AI Internship',
    organization: 'IBM (PBEL)',
    dates: '23 Jun 2025 – 23 Jul 2025',
    description: 'Completed a Generative AI internship through the IBM PBEL programme.',
  },
  {
    number: '05',
    role: 'Graphic Design Intern',
    organization: 'VS Kart',
    dates: '5 Jan 2026 – 4 Mar 2026',
    description: 'Contributed to graphic design and visual communication work.',
  },
  {
    number: '06',
    role: 'Author — Growing Up and Losing; Be My Valentine',
    organization: 'Anthology Contributions',
    description: 'Author of two anthologies, both featured on Amazon.',
  },
  {
    number: '07',
    role: 'Co-author — Artificial Intelligence and Bioinformatics in Breast Cancer',
    organization: 'Forthcoming Book Chapter · IIP Series',
    description:
      'Co-authored a chapter on machine-learning-based discovery of gene-expression biomarkers with Aaira Ahmed, Mansi Anand and Mantasha Khan. Submitted to IIP Series and undergoing revisions; publication is pending.',
  },
  {
    number: '08',
    role: 'Certifications',
    organization: 'Professional Development',
    description:
      'GenAI-Powered Data Analytics Job Simulation (Tata Group); Technology Job Simulation (Deloitte); Artificial Intelligence (Wipro); Advances in Strategic Human Resource Management (NPTEL).',
  },
];
