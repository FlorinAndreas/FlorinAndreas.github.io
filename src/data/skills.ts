export interface SkillGroup {
  name: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'Redux',
      'React Query',
      'Material UI',
      'microfrontends',
      'design systems',
    ],
  },
  {
    name: 'Backend and cloud',
    items: ['Node.js', 'AWS', 'Docker', 'CI/CD', 'SQL'],
  },
  {
    name: 'Testing',
    items: ['Jest', 'React Testing Library', 'Playwright', 'WebdriverIO'],
  },
  {
    name: 'AI-assisted development',
    items: ['agent workflows', 'code review automation'],
  },
];
