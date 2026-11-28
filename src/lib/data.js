// Site facts. Every visible string lives in ./copy.js.
export { CONTACT_COPY } from './copy';

export const SITE = {
  name: 'Syed Ahmed Haider',
  role: 'Cloud and AI systems architect, software & systems engineer',
  url: 'https://syedahmedhaidershah.com',
  email: 'syedahmedhaidershah@yahoo.com',
  github: 'https://github.com/syedahmedhaidershah',
  linkedin: 'https://www.linkedin.com/in/syedahmedhaidershah/',
  resume: '/Syed-Ahmed-Haider-Resume.pdf',
  tagline: 'Cloud and AI systems architect',
  title: 'Syed Ahmed Haider | Cloud and AI systems architect',
  description:
    'Syed Ahmed Haider is an experienced Full-Stack Software & Cloud Engineer and an Infrastructure Architect, doing agentic systems and platforms enablement.',
};

export const FIRST_JOB_YEAR = 2015;
export const YEARS = new Date().getFullYear() - FIRST_JOB_YEAR;

// Proof figures. Labels come from copy.js (HERO_COPY.proofLabels), same order.
export const PROOF_FIGURES = ['$120M+', `${YEARS}+`, '500M+', '6M+'];

export const withBase = (p) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${p}`;
