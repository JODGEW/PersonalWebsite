import type { HeroFact, PersonalInfo } from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Wenhao He',
  nickname: 'Jacky',
  role: 'Software Engineer',
  location: 'New York, NY',
  email: 'wenhaohe8@gmail.com',
  lede: 'I build and operate AI applications, combining LLM workflows with evaluation, evidence checks, and full-stack delivery.',
  siteUrl: 'https://wenhaohe.com',
  linkedIn: 'https://www.linkedin.com/in/wenhao-he-77126a230/',
  blogUrl: 'https://blog.wenhaohe.com',
  resumePath: '/files/Wenhao_He.pdf',
  portraitPath: '/images/profile-cutout.webp',
};

export const heroFacts: HeroFact[] = [
  { key: 'Role', value: 'SWE & Founder, ResumeMatch' },
  { key: 'Certified', value: 'AWS Developer, Assoc.' },
  { key: 'Education', value: 'M.S. Eng. Science (AI)' },
];
