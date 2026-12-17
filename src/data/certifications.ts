export interface CertificationItem {
  number: string;
  title: string;
  issuer: string;
}

export const certifications: CertificationItem[] = [
  {
    number: '01',
    title: 'GenAI-Powered Data Analytics Job Simulation',
    issuer: 'Tata Group',
  },
  {
    number: '02',
    title: 'Technology Job Simulation',
    issuer: 'Deloitte',
  },
  {
    number: '03',
    title: 'Artificial Intelligence',
    issuer: 'Wipro',
  },
  {
    number: '04',
    title: 'Advances in Strategic Human Resource Management',
    issuer: 'NPTEL',
  },
];
