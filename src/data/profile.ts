export const CONTACT_EMAIL = 'Florin.andreas90@gmail.com';

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
  note?: string;
}

export interface ExperienceEntry {
  company: string;
  current?: boolean;
  summary?: string;
  roles: ExperienceRole[];
}

export const PROOF_METRICS: ProofMetric[] = [
  { value: '8+', label: 'Years experience', context: 'Building web products' },
  { value: '429', label: 'PRs authored', context: 'Full-stack at Hertz' },
  { value: '340+', label: 'PRs reviewed', context: 'Across 21 engineers' },
  { value: '20% → 85%', label: 'Test coverage', context: 'Flipdish Portal' },
  { value: '10k+', label: 'Dashboard users', context: 'Flipdish SaaS' },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: 'Hertz',
    current: true,
    summary: 'Full-stack on an internal fleet operations web platform.',
    roles: [{ title: 'Senior Software Engineer', period: 'Apr 2025 – Present' }],
  },
  {
    company: 'Flipdish',
    summary: 'Progressed from intern to leading the Portal team on a restaurant ordering SaaS.',
    roles: [
      { title: 'Senior Front End Developer', period: 'Mar 2024 – Apr 2025', note: 'Led the Portal team' },
      { title: 'Front End Developer', period: 'Feb 2021 – Feb 2024' },
      { title: 'Junior Developer', period: 'Feb 2019 – Feb 2021' },
      { title: 'Junior Developer Intern', period: 'Nov 2018 – Feb 2019' },
    ],
  },
  {
    company: 'Earlier career',
    roles: [{ title: 'Career change into software from hospitality', period: 'Before Nov 2018' }],
  },
];

export const PROFILE = {
  name: 'Florin Andreas',
  role: 'Senior Software Engineer',
  currently: 'Senior Software Engineer at Hertz',
  positioning:
    'Full-stack engineer who ships production software end to end and builds AI agent workflows.',
  stackSummary:
    'React, TypeScript, Node.js, AWS · Microfrontends, testing, AI agent workflows',
  location: 'Ireland (Co. Meath, near Dublin)',
  linkedinUrl: 'https://www.linkedin.com/in/florin-andreas',
  githubUrl: 'https://github.com/FlorinAndreas',
  aboutParagraphs: [
    'I have spent 8+ years building web products. Since April 2025, I have been a Senior Software Engineer at Hertz, working full-stack on an internal fleet operations web platform.',
    'Before Hertz, I spent about 6.5 years at Flipdish, starting as an intern and progressing to Senior Front End Developer, where I led the Portal team. Earlier in my career, I changed into software from hospitality.',
    'I speak English, Spanish, Romanian and Serbian, and I hold a UCD Professional Academy certificate in leadership and management (2023).',
  ],
  quickFacts: [
    { label: 'Experience', value: '8+ years building web products' },
    { label: 'Current role', value: 'Senior Software Engineer at Hertz (since April 2025)' },
    { label: 'Previous', value: 'Flipdish (~6.5 years), intern to Senior Front End Developer' },
    { label: 'Languages', value: 'English, Spanish, Romanian, Serbian' },
    { label: 'Certificate', value: 'UCD Professional Academy — Leadership and Management (2023)' },
  ],
} as const;
