// Site facts. Every visible string lives in ./copy.js.
export { CONTACT_COPY } from './copy';

export const SITE = {
  name: 'Syed Ahmed Haider',
  role: 'Cloud and AI systems architect, software & systems engineer',
  url: 'https://syedahmedhaidershah.com',
  email: 'syedahmedhaidershah@yahoo.com',
  github: 'https://github.com/syedahmedhaidershah',
  linkedin: 'https://www.linkedin.com/in/syedahmedhaidershah/',
  blog: 'https://blog.syedahmedhaidershah.com/',
  resume: '/Syed-Ahmed-Haider-Resume.pdf',
  tagline: 'I fuel products.',
  description:
    'Syed Ahmed Haider designs cloud platforms and control planes for agentic AI systems. 11+ years in distributed systems, Kubernetes and backend engineering.',
};

export const FIRST_JOB_YEAR = 2015;
export const YEARS = new Date().getFullYear() - FIRST_JOB_YEAR;

// Proof figures. Labels come from copy.js (HERO_COPY.proofLabels), same order.
export const PROOF_FIGURES = ['$120M+', `${YEARS}+`, '500M+', '6M+'];

export const withBase = (p) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${p}`;
