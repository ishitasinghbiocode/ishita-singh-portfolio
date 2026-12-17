/** Leadership and additional profile information shown in the existing card layout. */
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
    role: 'Author — Growing Up and Losing; Be My Valentine',
    organization: 'Anthology Contributions',
    description:
      'Author of two anthologies, both featured on Amazon.',
  },
  {
    number: '04',
    role: 'Co-author — Artificial Intelligence and Bioinformatics in Breast Cancer',
    organization: 'Forthcoming Book Chapter · IIP Series',
    description:
      'Co-authored a chapter on machine-learning-based discovery of gene-expression biomarkers with Aaira Ahmed, Mansi Anand and Mantasha Khan. Submitted to IIP Series and undergoing revisions; publication is pending.',
  },
  {
    number: '05',
    role: 'Certifications',
    organization: 'Professional Development',
    description:
      'GenAI-Powered Data Analytics Job Simulation (Tata Group); Technology Job Simulation (Deloitte); Artificial Intelligence (Wipro); Advances in Strategic Human Resource Management (NPTEL).',
  },
];
