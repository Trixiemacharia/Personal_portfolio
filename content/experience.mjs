// @ts-check
// Experience, reverse-chronological by start date. Source: CV (2026). Unknown fields are null and not rendered.
// Confidentiality: client work is described at the level of architecture and responsibility only.

/**
 * @typedef {Object} Role
 * @property {string} id
 * @property {string} title
 * @property {string} org
 * @property {string | null} type      e.g. Freelance, Industrial attachment. null = unknown, not shown.
 * @property {string | null} start     Display string, e.g. "Sep 2026". null = unknown.
 * @property {string | null} end       "Present" or display string. null = unknown.
 * @property {string} location
 * @property {string[]} bullets        Verb + what + technology (+ outcome only if sourced).
 * @property {string | null} caseStudy Slug of a related case study.
 */

/** @type {Role[]} */
export const experience = [
  {
    id: 'ai-salon',
    title: 'Freelance Junior Full-Stack Developer & Technical Support',
    org: 'AI Salon Kenya & business clients',
    type: 'Freelance',
    start: 'Sep 2026',
    end: 'Present',
    location: 'Nairobi, Kenya',
    bullets: [
      'Build and maintain internal web applications for AI Salon Kenya staff, covering appointment scheduling and internal record tracking.',
      'Build client-facing web applications for retail business clients, turning their commercial requirements into working features.',
      'Develop and consume REST APIs that connect these applications to relational databases, inventory tools and external payment services.',
      'Handle second- and third-line support: root-cause debugging of application incidents and fixing slow database queries.',
      'Write system specifications and API guides, and support end users through user acceptance testing.',
    ],
    caseStudy: null,
  },
  {
    id: 'deeptrack',
    title: 'Backend Developer',
    org: 'DeepTrack Inc',
    type: null,
    start: 'Jul 2026',
    end: 'Sep 2026',
    location: 'Nairobi, Kenya',
    bullets: [
      'Migrated the backend of Sentinel, a compliance and identity-verification platform, to Convex, including schema design, custom queries and authenticated endpoints.',
      'Traced and fixed the schema and type mismatches that were causing server build failures.',
      'Implemented KYC, KYB and KYI verification logic and biometric liveness-data capture routines with the wider engineering team.',
      'Applied data-protection controls to confidential identity records as they moved through processing pipelines.',
    ],
    caseStudy: 'sentinel',
  },
  {
    id: 'ampitech',
    title: 'Digital Research & Cyber Threat Data Attaché',
    org: 'Ampitech Solutions',
    type: 'Industrial attachment',
    start: null,
    end: null,
    location: 'Nairobi, Kenya',
    bullets: [
      'Ran OSINT investigations to map attack surfaces and digital footprints.',
      'Extracted and cleaned large log datasets in Python, normalising unstructured telemetry for analysis.',
      'Wrote SQL queries to cross-reference records from several sources and surface entity relationships and anomalies.',
      'Wrote up findings as structured reports and briefs for leadership.',
    ],
    caseStudy: null,
  },
];
