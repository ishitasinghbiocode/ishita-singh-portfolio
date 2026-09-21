/** Contact links — update URLs and emails here. */
export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: 'github' | 'linkedin' | 'orcid' | 'mail';
  external?: boolean;
  mailto?: boolean;
}

/** Social/profile links — displayed as individual contact rows. */
export const socialLinks: ContactLink[] = [
  {
    label: 'GitHub',
    value: 'github.com/ishitasinghbiocode',
    href: 'https://github.com/ishitasinghbiocode',
    icon: 'github',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'in/ishitasinghbtech',
    href: 'https://www.linkedin.com/in/ishitasinghbtech',
    icon: 'linkedin',
    external: true,
  },
  {
    label: 'ORCID',
    value: '0009-0004-8694-4551',
    href: 'https://orcid.org/0009-0004-8694-4551',
    icon: 'orcid',
    external: true,
  },
];

/** Email addresses — displayed together as a single unified email block. */
export const emailAddresses: ContactLink[] = [
  {
    label: 'Primary',
    value: 'ishitasingh.dr26@gmail.com',
    href: 'mailto:ishitasingh.dr26@gmail.com',
    icon: 'mail',
    mailto: true,
  },
  {
    label: 'Alternate',
    value: 'ishita2024btech@gmail.com',
    href: 'mailto:ishita2024btech@gmail.com',
    icon: 'mail',
    mailto: true,
  },
];

/** Kept for backward compatibility — full list in original order. */
export const contactLinks: ContactLink[] = [...socialLinks, ...emailAddresses.map((e) => ({ ...e, label: 'Email' }))];
