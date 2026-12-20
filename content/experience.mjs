// @ts-check
// Experience, newest first. Dates from the CV (2026). Bullets are the approved reference copy.
// AI Salon title chosen by Stacy (2026-12-19). Unknown dates are null and the date chip is hidden.
// Confidentiality: client and Deeptrack work is described at the level of responsibility only.

/**
 * @typedef {Object} Role
 * @property {string} id
 * @property {string} title
 * @property {string} org
 * @property {string | null} start   null = unknown, chip hidden
 * @property {string | null} end
 * @property {{text: string, strong?: boolean}[][]} bullets   Each bullet is a list of runs.
 * @property {string[]} chips
 */

/** @type {Role[]} */
export const experience = [
  {
    id: 'ai-salon',
    title: 'Freelance Full-Stack Developer & Technical Support',
    org: 'AI Salon Kenya & Business Clients',
    start: 'Sep 2026',
    end: 'Present',
    bullets: [
      [{ text: 'Built internal business applications, operational portals and retail client solutions.' }],
      [{ text: 'REST API integrations and database-backed systems.' }],
      [{ text: 'Git workflows, code reviews, UAT and documentation.' }],
      [{ text: 'Troubleshooting and technical support for client teams.' }],
    ],
    chips: ['Django', 'React', 'SQL', 'Git'],
  },
  {
    id: 'deeptrack',
    title: 'Backend Developer',
    org: 'Deeptrack Inc',
    start: 'Jul 2026',
    end: 'Sep 2026',
    bullets: [
      [
        { text: 'Backend engineering on ' },
        { text: 'Sentinel', strong: true },
        { text: ', an enterprise compliance and identity-verification platform.' },
      ],
      [{ text: 'Designed the Convex schema and led the data migration.' }],
      [{ text: 'Built authenticated endpoints for KYC, KYB and KYI verification workflows, including capture of biometric liveness data.' }],
      [{ text: 'Data protection, debugging and secure handling of identity records.' }],
    ],
    chips: ['Convex', 'REST APIs', 'KYC / KYB', 'Auth'],
  },
  {
    id: 'ampitech',
    title: 'Digital Research & Cyber Threat Data Attaché',
    org: 'Ampitech Solutions',
    start: 'May 2025',
    end: 'Aug 2025',
    bullets: [
      [{ text: 'OSINT investigations and threat research.' }],
      [{ text: 'Data preprocessing in Python and analytics in SQL.' }],
      [{ text: 'Operational security and technical reporting.' }],
    ],
    chips: ['OSINT', 'Python', 'SQL'],
  },
];
