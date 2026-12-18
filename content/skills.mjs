// @ts-check
// Skills tagged by level of evidence (Brief §2.5):
//   Professional = used in paid work · Project = used in a listed project · Familiar = studied or experimented with.
// Levels follow the brief's suggestions, narrowed where the repos don't support them (see CLAIMS.md / CONTENT_TODO.md).

/** @typedef {'Professional' | 'Project' | 'Familiar'} Level */
/** @typedef {{group: string, items: {name: string, level: Level}[]}} SkillGroup */

/** @type {Level[]} */
export const levels = ['Professional', 'Project', 'Familiar'];

export const levelHelp = {
  Professional: 'used in paid work',
  Project: 'used in a project on this page',
  Familiar: 'studied or experimented with',
};

/** @type {SkillGroup[]} */
export const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'Python', level: 'Professional' },
      { name: 'JavaScript', level: 'Professional' },
      { name: 'SQL', level: 'Professional' },
      { name: 'HTML & CSS', level: 'Professional' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Django', level: 'Professional' },
      { name: 'Django REST Framework', level: 'Professional' },
      { name: 'REST API design', level: 'Professional' },
      { name: 'Celery', level: 'Project' },
      { name: 'Redis', level: 'Project' },
      { name: 'WebSockets (Django Channels)', level: 'Project' },
      { name: 'JWT authentication', level: 'Project' },
    ],
  },
  {
    group: 'Frontend',
    items: [{ name: 'React', level: 'Project' }],
  },
  {
    group: 'Data',
    items: [
      { name: 'Convex', level: 'Professional' },
      { name: 'MySQL', level: 'Project' },
      { name: 'MariaDB', level: 'Project' },
      { name: 'PostgreSQL', level: 'Project' },
    ],
  },
  {
    group: 'AI / ML',
    items: [
      { name: 'Document ingestion and chunking for RAG', level: 'Project' },
      { name: 'Sentence-transformer embeddings', level: 'Project' },
      { name: 'LLM integration with deterministic fallback', level: 'Project' },
      { name: 'OpenCV', level: 'Project' },
      { name: 'DeepFace', level: 'Project' },
      { name: 'Vector retrieval and reranking', level: 'Familiar' },
      { name: 'Ollama / Qwen 2.5', level: 'Familiar' },
    ],
  },
  {
    group: 'Integrations',
    items: [{ name: 'M-Pesa Daraja: STK Push and payment callbacks', level: 'Project' }],
  },
  {
    group: 'Security',
    items: [
      { name: 'Authentication and RBAC', level: 'Professional' },
      { name: 'KYC / KYB identity-verification workflows', level: 'Professional' },
      { name: 'Secure coding', level: 'Professional' },
      { name: 'OSINT and threat research', level: 'Professional' },
      { name: 'SIEM analysis (Splunk, ELK, Wazuh)', level: 'Familiar' },
      { name: 'Burp Suite, Wireshark', level: 'Familiar' },
    ],
  },
  {
    group: 'Tooling',
    items: [
      { name: 'Git and GitHub', level: 'Professional' },
      { name: 'Linux', level: 'Professional' },
      { name: 'Postman', level: 'Professional' },
      { name: 'pytest', level: 'Project' },
      { name: 'Vercel', level: 'Project' },
    ],
  },
];
