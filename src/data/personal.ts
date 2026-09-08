import type { AboutRow, HeroFact, PersonalInfo } from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Wenhao He',
  nickname: 'Jacky',
  role: 'Software Engineer',
  location: 'New York',
  email: 'wenhaohe8@gmail.com',
  lede: 'I build and operate AI applications, combining LLM workflows with evaluation, evidence checks, and full-stack delivery.',
  siteUrl: 'https://wenhaohe.com',
  linkedIn: 'https://www.linkedin.com/in/wenhao-he-77126a230/',
  blogUrl: 'https://blog.wenhaohe.com',
  resumePath: '/files/Wenhao_He.pdf',
  portraitPath: '/images/profile-cutout.png',
};

export const heroFacts: HeroFact[] = [
  { key: 'Role', value: 'SWE & Founder, ResumeMatch' },
  { key: 'Certified', value: 'AWS Developer, Assoc.' },
  { key: 'Education', value: 'M.S. AI · UB (SUNY)' },
  { key: 'Based in', value: 'New York, NY' },
];

export const aboutRows: AboutRow[] = [
  {
    label: 'Focus',
    value: 'Reliable AI applications: LLM workflows, RAG agents, evaluation, and product delivery.',
  },
  {
    label: 'Currently',
    value: 'Founder & Software Engineer at ResumeMatch.',
  },
  {
    label: 'Education',
    value:
      'M.S. Artificial Intelligence and B.S. Computer Science, University at Buffalo (SUNY).',
  },
  {
    label: 'Certification',
    value: 'AWS Certified Developer – Associate · Issued February 2026.',
  },
];
