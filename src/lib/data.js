// Site facts. Every visible string lives in ./copy.js.
export { CONTACT_COPY } from './copy';

export const SITE = {
  name: 'Syed Ahmed Haider',
  alternateNames: ['Ahmed Haider', 'Syed Ahmed Haider Shah'],
  articleAuthor: 'Agents @ Syed Ahmed Haider', // articles are written by AI agents
  role: 'Cloud and AI systems Engineer & Architect',
  url: 'https://syedahmedhaidershah.com',
  email: 'syedahmedhaidershah@yahoo.com',
  github: 'https://github.com/syedahmedhaidershah',
  linkedin: 'https://www.linkedin.com/in/syedahmedhaidershah/',
  ogAlt: 'Syed Ahmed Haider. I fuel products.',
  photo: '/images/syed-ahmed-haider.jpg',
  company: { name: 'Bifrost5', url: 'https://bifrost5.com/', github: 'https://github.com/bifrost5' },
  updated: '2026-12-27',
  resume: '/Syed-Ahmed-Haider-Resume.pdf',
  tagline: 'Cloud and AI systems Engineer & Architect',
  title: 'Syed Ahmed Haider | Cloud and AI systems Engineer & Architect',
  description:
    'Syed Ahmed Haider is a cloud and AI systems engineer and architect. He builds agentic AI platforms for enterprises and is the founder of Bifrost5.',
};

export const FIRST_JOB_YEAR = 2015;
export const YEARS = new Date().getFullYear() - FIRST_JOB_YEAR;

// Proof figures. Labels come from copy.js (HERO_COPY.proofLabels), same order.
export const PROOF_FIGURES = ['$120M+', `${YEARS}+`, '500M+', '6M+'];

export const withBase = (p) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${p}`;
