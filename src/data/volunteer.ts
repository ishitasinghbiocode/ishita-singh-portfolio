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
];

export const additionalExperienceItems: VolunteerItem[] = [
  {
    number: '01',
    role: 'Web Development Internship',
    organization: 'IBM (PBEL)',
    dates: '18 Jul 2025 – 3 Aug 2025',
    description: 'Completed a web development internship through the IBM PBEL programme.',
  },
  {
    number: '02',
    role: 'Generative AI Internship',
    organization: 'IBM (PBEL)',
    dates: '23 Jun 2025 – 23 Jul 2025',
    description: 'Completed a Generative AI internship through the IBM PBEL programme.',
  },
  {
    number: '03',
    role: 'Graphic Design Intern',
    organization: 'VS Kart',
    dates: '1 Jun 2025 – 30 Jun 2025',
    description: 'Contributed to graphic design and visual communication work.',
  },
];
