/** Volunteer / leadership data — add new entries to this array. */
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
    role: 'Bioinformatics Placement Coordinator',
    description:
      'Placement-related student coordination, communication and placement activities for the Bioinformatics department.',
  },
  {
    number: '02',
    role: 'Graphic Design Intern',
    organization: 'VS Kart',
    dates: 'Jun 2025 – Jul 2025',
    description: 'Created digital graphics and promotional content.',
  },
  {
    number: '03',
    role: 'Digital Communication Manager',
    organization: 'CARENEST FOUNDATION',
    dates: 'Jan 2025 – Present',
    description: 'Managed digital communication and online outreach.',
  },
];
