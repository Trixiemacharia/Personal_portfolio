// @ts-check
// Single source of truth for identity, links and hero copy.
// Every value here is traceable to the CV (CV) or the redesign brief (Brief §n). See CLAIMS.md.

/**
 * @typedef {Object} Site
 * @property {string} name
 * @property {string} shortName
 * @property {string} title
 * @property {string} focus
 * @property {string} location
 * @property {string} timezone
 * @property {string} email
 * @property {string} github
 * @property {string} linkedin
 * @property {string} origin       Production origin, no trailing slash. Used for canonical, OG, sitemap.
 * @property {{path: string, filename: string, updated: string} | null} cv
 * @property {string[]} intro      Two or three sentences, first person.
 * @property {string} positioning
 * @property {string} availability
 * @property {{code: string, caption: string, source: string}} heroArtifact
 */

/** @type {Site} */
export const site = {
  name: 'Stacy Gathigia Macharia',
  shortName: 'Stacy Macharia',
  title: 'Full-Stack Software Developer',
  focus: 'Backend engineering · AI integration · Secure systems',
  location: 'Nairobi, Kenya',
  timezone: 'EAT, UTC+3',
  email: 'stacymacharia08@gmail.com',
  github: 'https://github.com/Trixiemacharia',
  linkedin: 'https://www.linkedin.com/in/stacy-macharia-3bb908412',
  origin: 'https://portfolio-eight-gamma-xfr0320nn3.vercel.app',
  // Public copy of the CV with the phone number and the references section redacted.
  cv: { path: '/Stacy-Gathigia-Macharia-CV.pdf', filename: 'Stacy-Gathigia-Macharia-CV.pdf', updated: '2026' },
  intro: [
    'I build backend systems and full-stack applications in Python, Django and React, from M-Pesa payment integrations to identity-verification workflows for a compliance platform.',
    'I’m currently building a document-grounded RAG system over NIST and OWASP security guidance.',
  ],
  positioning:
    'I build backend-heavy software that has to be correct: payments, identity verification and document retrieval. I care about clean APIs, sound data models and systems other people can maintain.',
  availability:
    'Open to full-time software engineering roles, contract work, and graduate or internship programmes. Based in Nairobi (EAT, UTC+3) and open to remote and hybrid work.',
  heroArtifact: {
    code: `POST /api/v1/wallet/transfer/
Authorization: Bearer <access-token>
Idempotency-Key: transfer-unique-client-key
Content-Type: application/json

{"beneficiary": "<beneficiary-uuid>",
 "amount": "1250.00",
 "description": "Invoice 42"}`,
    caption:
      'A FinGuard transfer. The idempotency key makes retries safe, and the transfer is risk-scored inside the same database transaction before any balance changes.',
    source: 'FinGuard FRAUD_SYSTEM.md',
  },
};
