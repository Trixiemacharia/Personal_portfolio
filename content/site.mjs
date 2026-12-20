// @ts-check
// Identity, links and all home-page copy. Components in tools/ only render this.
// Copy is word for word from design/portfolio-design-reference.html (approved), except where a fact
// in the repos disagreed; those edits are listed in AUDIT.md §6 and CHANGES.md. Sources: CLAIMS.md.

/**
 * @typedef {{text: string, accent?: boolean}} Run   A piece of a heading; accent = rose.
 * @typedef {{id: string, title: string, desc: string, icon: string}} Domain
 *
 * @typedef {Object} Site
 * @property {string} name
 * @property {string} shortName
 * @property {string} title
 * @property {string} tagline              Under the logo in the header.
 * @property {string} location
 * @property {string} timezone
 * @property {string} email
 * @property {string} github
 * @property {string} linkedin
 * @property {string} origin               Production origin, no trailing slash.
 * @property {{path: string, filename: string} | null} cv
 * @property {{title: string, description: string}} seo
 */

/** @type {Site} */
export const site = {
  name: 'Stacy Gathigia Macharia',
  shortName: 'Stacy Macharia',
  title: 'Software Developer (Backend · Full-Stack · AI)',
  tagline: 'BACKEND · FULL-STACK · AI',
  location: 'Nairobi, Kenya',
  timezone: 'EAT, UTC+3',
  email: 'stacymacharia08@gmail.com',
  github: 'https://github.com/Trixiemacharia',
  linkedin: 'https://www.linkedin.com/in/stacy-macharia-3bb908412',
  origin: 'https://portfolio-eight-gamma-xfr0320nn3.vercel.app',
  // Public copy of the CV with the phone number and the references section redacted. Served from the site root.
  cv: { path: '/Stacy-Gathigia-Macharia-CV.pdf', filename: 'Stacy-Gathigia-Macharia-CV.pdf' },
  seo: {
    title: 'Stacy Macharia — Backend & Full-Stack Developer, Nairobi',
    description:
      'Stacy Gathigia Macharia, software developer in Nairobi: backend systems in Python and Django, M-Pesa payment flows, identity verification and document-grounded retrieval for security documentation.',
  },
};

export const hero = {
  rule: 'SOFTWARE ENGINEERING / PORTFOLIO SM-01',
  kicker: 'BACKEND ENGINEERING / FULL-STACK',
  // h1 lines: solid, rose, outlined, outlined
  lines: [
    { text: 'SOFTWARE', style: 'solid' },
    { text: 'SYSTEMS.', style: 'rose' },
    { text: 'BUILT TO', style: 'outline' },
    { text: 'BE RIGHT.', style: 'outline' },
  ],
  // Intro with three rose bold phrases. Last sentence edited from the reference (AUDIT §6 D): retrieval is in progress.
  intro: [
    { text: 'I’m Stacy Gathigia Macharia, a software developer focused on ' },
    { text: 'full-stack engineering', strong: true },
    { text: ', ' },
    { text: 'AI integration', strong: true },
    { text: ' and ' },
    { text: 'secure systems', strong: true },
    {
      text: '. I’ve built M-Pesa payment flows and identity verification for a compliance platform, and I’m building document-grounded retrieval over cybersecurity documentation.',
    },
  ],
  badge: ['BACKEND /', 'AI /', 'SECURITY'],
  status: [
    { k: 'STATUS /', v: 'OPEN TO ROLES', rose: true },
    { k: 'FOCUS /', v: 'BACKEND SYSTEMS', rose: false },
    { k: 'BASE /', v: 'NAIROBI, EAT', rose: true },
  ],
};

export const about = {
  heading: /** @type {Run[]} */ ([{ text: 'SOFTWARE THAT ' }, { text: 'HAS TO WORK.', accent: true }]),
  paragraphs: [
    'I build backend systems and full-stack applications that solve practical business problems, combining API design, data modelling, secure architecture and AI integration.',
    'I’ve worked on payments, identity verification, compliance tooling, internal business systems and threat research. I’m comfortable from requirements through implementation, testing, debugging and support.',
    'I care about systems that are correct, secure and easy for the next engineer to maintain.',
  ],
  motto: 'CORRECT FIRST. THEN FAST.',
};

export const experienceIntro = {
  heading: /** @type {Run[]} */ ([{ text: 'WHERE I’VE ' }, { text: 'SHIPPED.', accent: true }]),
};

export const projectsIntro = {
  heading: /** @type {Run[]} */ ([{ text: 'THINGS I’VE ' }, { text: 'BUILT.', accent: true }]),
};

export const expertise = {
  heading: /** @type {Run[]} */ ([{ text: 'WHAT I BRING TO ' }, { text: 'A TEAM.', accent: true }]),
  lead: 'From API design and data modelling to secure workflows and AI-powered retrieval.',
  /** @type {Domain[]} */
  domains: [
    {
      id: 'backend',
      title: 'Backend & APIs',
      desc: 'REST APIs in Django and DRF, background jobs with Celery and Redis, WebSockets and JWT authentication.',
      icon: 'database',
    },
    {
      id: 'fullstack',
      title: 'Full-Stack Applications',
      desc: 'Business applications, operational portals and dashboards, with React frontends on top of Django backends.',
      icon: 'code',
    },
    {
      id: 'secure',
      title: 'Secure Systems',
      desc: 'Authentication and RBAC, KYC and KYB verification workflows, secure data handling and security testing.',
      icon: 'shield',
    },
    {
      // Edited (AUDIT §6 E): retrieval and reranking are not built yet.
      id: 'ai',
      title: 'AI Integration',
      desc: 'Retrieval-augmented generation: document processing and chunking, with embeddings, retrieval and reranking in progress. Also face recognition with DeepFace.',
      icon: 'spark',
    },
    {
      // Edited (AUDIT §6 F): no C2B code in the public repos.
      id: 'payments',
      title: 'Payments & Fintech',
      desc: 'M-Pesa Daraja: STK Push and payment callbacks, subscription billing and retrying failed payments.',
      icon: 'card',
    },
    {
      id: 'threat',
      title: 'Threat Research',
      desc: 'OSINT investigations, preprocessing data in Python, analytics in SQL and technical reporting.',
      icon: 'search',
    },
  ],
};

export const stack = {
  heading: /** @type {Run[]} */ ([{ text: 'TOOLS I ' }, { text: 'BUILD WITH.', accent: true }]),
  rowA: ['Python', 'Django', 'Django REST Framework', 'React', 'JavaScript', 'PostgreSQL', 'MySQL', 'Convex', 'Redis', 'Celery'],
  rowB: ['WebSockets', 'JWT', 'M-Pesa Daraja', 'DeepFace', 'RAG', 'Embeddings', 'pytest', 'Git', 'Linux', 'Postman', 'Vercel'],
};

export const educationIntro = {
  heading: /** @type {Run[]} */ ([{ text: 'ALWAYS ' }, { text: 'LEARNING.', accent: true }]),
};

export const services = {
  heading: /** @type {Run[]} */ ([{ text: 'HOW I CAN ' }, { text: 'HELP.', accent: true }]),
  lead: 'For teams hiring and for clients on contract: practical engineering, delivered and documented.',
  items: [
    'Backend & API Engineering',
    'Full-Stack Web Applications',
    'M-Pesa Payment Integration',
    'Identity Verification & KYC Workflows',
    'Database Design & Migration',
    'Authentication, RBAC & Security Testing',
    'AI Integration & RAG Pipelines',
    'Technical Support & Documentation',
  ],
};

export const contact = {
  heading: /** @type {Run[]} */ ([{ text: 'GOT A SYSTEM THAT ' }, { text: 'HAS TO WORK?', accent: true }]),
  availability:
    'I’m open to full-time roles, contract work and graduate programmes. I’m based in Nairobi (EAT) and work remotely or hybrid.',
  channels: {
    github: 'Code, repositories and projects',
    linkedin: 'Professional profile and network',
  },
};

export const banner = ['CORRECT FIRST, THEN FAST', 'SECURE BY DEFAULT', 'BUILT TO BE MAINTAINED'];

export const footer = {
  role: 'SOFTWARE DEVELOPER',
  blurb: 'Backend systems, full-stack applications and AI-powered tools, built to be correct and secure.',
  cta: {
    status: 'AVAILABLE FOR WORK',
    title: 'Hiring a full-stack developer?',
    body: 'Let’s talk about what you’re building.',
    action: 'Start a conversation',
  },
  copyright: '© 2026 Stacy Gathigia Macharia. All rights reserved.',
  built: 'Built in Nairobi, Kenya.',
};

// Section order drives the nav, the "0X /" labels and which sections get the blueprint grid.
export const sections = [
  { id: 'about', nav: 'About', label: 'ABOUT ME' },
  { id: 'experience', nav: 'Experience', label: 'CAREER & EXPERIENCE' },
  { id: 'projects', nav: 'Projects', label: 'PROJECTS & PLATFORMS' },
  { id: 'expertise', nav: 'Expertise', label: 'ENGINEERING DOMAINS' },
  { id: 'stack', nav: 'Stack', label: 'TECHNOLOGY STACK' },
  { id: 'education', nav: 'Education', label: 'EDUCATION & TRAINING' },
  { id: 'services', nav: 'Services', label: 'CAPABILITIES & SERVICES' },
  { id: 'contact', nav: 'Contact', label: 'LET’S CONNECT' },
];
