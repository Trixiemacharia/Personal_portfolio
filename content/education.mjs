// @ts-check
// Education and training. Source: CV (2026) and Stacy (Dec 2026: graduated 2026; SOC programme in progress). Unknown providers are omitted, not guessed.

/**
 * @typedef {Object} Training
 * @property {string} id
 * @property {string} type        Label before the year, e.g. DEGREE.
 * @property {string | null} when Year or status shown after the type. null = unknown, not shown.
 * @property {string} name
 * @property {string} provider
 */

/** @type {Training[]} */
export const education = [
  // CV: "Completed a BSc in Computer Science"; graduation year not given.
  { id: 'bsc', type: 'Degree', when: '2026', name: 'BSc Computer Science', provider: 'Egerton University, Kenya' },
  // CV: "AI Salon Accelerator Fellowship (Jun 2026 – Dec 2026)".
  { id: 'fellowship', type: 'Fellowship', when: '2026', name: 'AI & Software Development Fellowship', provider: 'AI Salon Accelerator' },
  // Provider not given.
  { id: 'soc', type: 'Training', when: 'In progress', name: 'SOC Analyst Programme', provider: 'Cybersecurity & threat detection' },
];
