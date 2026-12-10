export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudyLinks {
  codeUrl?: string;
  liveDemoUrl?: string;
  // Flip to true to make the Live demo link clickable.
  liveDemoReady?: boolean;
}

export interface CaseStudy {
  slug: string;
  featured?: boolean;
  category: string;
  title: string;
  summary: string;
  myRole: string;
  stack: string[];
  highlights: string[];
  resultMetrics: CaseStudyMetric[];
  problem: string;
  approach: string;
  approachPoints?: string[];
  result: string;
  lessons?: string[];
  hasPipelineDiagram?: boolean;
  image?: CaseStudyImage;
  links?: CaseStudyLinks;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'pr-proof-open-source-verification',
    featured: true,
    category: 'Featured · Open-source project',
    title: 'pr-proof: an open-source PR verification bot and dashboard',
    summary:
      'A GitHub Action that runs configurable checks on every pull request—human or AI-authored—and posts one sticky evidence report, backed by an AWS serverless API and a React dashboard.',
    myRole: 'Sole author',
    stack: [
      'GitHub Actions',
      'Node.js',
      'TypeScript',
      'React',
      'React Query',
      'AWS Lambda',
      'API Gateway',
      'DynamoDB',
      'AWS CDK',
      'S3 + CloudFront',
      'Vitest',
      'Playwright',
    ],
    highlights: [
      'One sticky PR evidence report with pass/fail and durations',
      'AWS CDK stack: Lambda, HTTP API, DynamoDB, S3 + CloudFront',
      '52 automated tests (40 Vitest unit, 12 Playwright e2e) · MIT licensed',
    ],
    resultMetrics: [
      { value: '52 tests', label: '40 Vitest unit · 12 Playwright e2e (desktop & mobile)' },
      { value: '1 sticky PR', label: 'Evidence report with pass/fail and durations' },
      { value: 'AWS CDK', label: 'Lambda, HTTP API, DynamoDB, S3 + CloudFront' },
      { value: 'MIT', label: 'Open-source · CI dogfoods itself on its own PRs' },
    ],
    image: {
      src: './pr-proof-dashboard.webp',
      alt: 'pr-proof dashboard showing verified repositories, overall pass rate, and check history in demo mode',
      caption: 'pr-proof dashboard repository list in demo mode.',
    },
    links: {
      codeUrl: 'https://github.com/FlorinAndreas/pr-proof',
      liveDemoUrl: 'https://d29ibptkkefn8c.cloudfront.net',
      liveDemoReady: true,
    },
    problem:
      'Whether a pull request is written by a person or an AI agent, reviewers still need clear proof that checks actually ran and passed. Raw CI logs are scattered across jobs, and I wanted a public, reusable version of the verify-before-merge idea behind my own agent workflow.',
    approach:
      'I built pr-proof as an MIT-licensed, end-to-end system with three parts and infrastructure as code:',
    approachPoints: [
      'GitHub Action: runs a configurable set of checks (lint, type check, unit, integration, e2e, or any command) on every pull request and posts one sticky evidence report on the PR with pass/fail status and durations.',
      'Serverless API: a Node.js + TypeScript API on AWS Lambda, API Gateway and DynamoDB stores verification reports.',
      'Reporting dashboard: a React + TypeScript + React Query dashboard displays pass rates and verification history per repository.',
      'Infrastructure: defined with AWS CDK (Lambda, HTTP API, DynamoDB, S3 + CloudFront, with an optional custom domain).',
    ],
    result:
      'The project ships with 52 automated tests (40 Vitest unit tests and 12 Playwright end-to-end tests across desktop and mobile), and its CI dogfoods the pr-proof action on its own pull requests.',
  },
  {
    slug: 'ai-agent-team-for-pull-requests',
    featured: true,
    hasPipelineDiagram: true,
    category: 'Featured · AI agent workflows',
    title: 'A team of AI agents that ship, review and verify my pull requests.',
    summary:
      'Five single-purpose agents that take a ticket to a pull request, review it line by line, fix feedback, verify with automated tests and prepare release paperwork before a human merges.',
    myRole:
      'Designed and built the five-agent workflow, ran it on day-to-day pull requests, and led my team’s first internal AI agent demo session.',
    stack: ['AI agent workflows', 'Code review automation', 'CI/CD', 'Jest', 'Playwright'],
    highlights: [
      'Five single-purpose agents, each with one job',
      'Verification evidence posted at the top of each PR',
      'Ran my team’s first internal AI agent demo session',
    ],
    resultMetrics: [
      { value: '5 agents', label: 'Single-purpose workflow stages' },
      { value: '5 checks', label: 'Lint, types, unit, integration, e2e' },
      { value: '1st demo', label: 'Internal team AI agent session' },
    ],
    problem:
      'Asking a single general-purpose AI prompt to handle an entire change—writing code, reviewing it, testing it and preparing release paperwork—leads to uneven output. Context gets muddied and verification is easy to skip.',
    approach:
      'I split the workflow into five narrow AI agents, each responsible for one clear job:',
    approachPoints: [
      'Build agent: drives a ticket to a single pull request and waits for CI.',
      'Review agent: reviews the pull request line by line and gives a clear verdict.',
      'Fix agent: addresses and fixes review comments.',
      'Verify agent: proves the change works by running lint, type checks, unit, integration and end-to-end tests, posting the evidence at the top of the pull request.',
      'Release prep agent: prepares the release paperwork before a human merges.',
    ],
    result:
      "Splitting the pipeline into narrow agents produced more dependable pull requests than relying on one broad agent. I also ran my team's first internal AI agent demo session to walk through how the setup works in practice.",
    lessons: [
      'The verify step matters more than the coding step.',
      'Narrow agents beat one clever agent.',
    ],
  },
  {
    slug: 'incremental-design-system-migration',
    category: 'Design systems & platform',
    title: 'Migrating a production app to a new design system without a big-bang rewrite.',
    summary:
      'Moved a production app on a large enterprise fleet platform off a legacy UI library onto a MUI-based design system in small slices through to v2.0.0.',
    myRole:
      'Led the incremental UI migration at Hertz while raising core test coverage, speeding up unit tests and shrinking the Docker image.',
    stack: ['React', 'TypeScript', 'Material UI', 'Design systems', 'Jest', 'Docker'],
    highlights: [
      'v2.0.0 design system release',
      '~35% faster unit tests',
      'Docker image cut by ~650 MB (2 GB to 1.4 GB)',
      'Core test coverage: ~10% to 70%+',
    ],
    resultMetrics: [
      { value: 'v2.0.0', label: 'Design system release' },
      { value: '~35%', label: 'Faster unit tests' },
      { value: '~650 MB', label: 'Smaller Docker image (2 GB → 1.4 GB)' },
      { value: '~10% → 70%+', label: 'Core app test coverage' },
    ],
    problem:
      'A production web application on a large enterprise fleet platform relied on a legacy UI library. A big-bang rewrite carried high delivery risk, while core application code had about 10% test coverage, slow unit test runs and a 2 GB Docker image.',
    approach:
      'At Hertz, I led the migration off the legacy UI library onto a Material UI-based design system in small, incremental slices rather than stopping feature delivery for a full rewrite. Alongside the migration, I raised test coverage on core application code, sped up the unit test suite and reduced the Docker image footprint.',
    result:
      'We migrated the production app smoothly through to a v2.0.0 release of the design system. Unit test time dropped by about 35%, the Docker image shrank by about 650 MB (from 2 GB to 1.4 GB), and test coverage on core application code increased from about 10% to 70%+.',
  },
  {
    slug: 'from-frontend-to-full-stack',
    category: 'Full-stack ownership',
    title: 'From frontend to full-stack.',
    summary:
      'From leading frontend architecture and microfrontends on a restaurant ordering SaaS to end-to-end full-stack delivery on a large enterprise fleet platform.',
    myRole:
      'Portal team lead and Senior Front End Developer at Flipdish; Senior Software Engineer working full-stack end to end at Hertz, mentoring a junior engineer for eight months.',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'AWS',
      'Material UI',
      'Microfrontends',
      'SQL',
    ],
    highlights: [
      'Flipdish: ~40% better performance, 20% to 85% coverage',
      'Flipdish: 10k+ user dashboard, 50+ MUI components',
      'Hertz: 429 PRs authored, 340+ reviewed for 21 engineers',
      'Mentored a junior engineer for 8 months',
    ],
    resultMetrics: [
      { value: '~40%', label: 'Better performance (Flipdish)' },
      { value: '20% → 85%', label: 'Test coverage · ~45% fewer bugs' },
      { value: '50+ MUI', label: 'Components · ~30% faster delivery' },
      { value: '429 / 340+', label: 'PRs authored / reviewed (Hertz)' },
    ],
    problem:
      'After progressing from intern to Senior Front End Developer on a restaurant ordering SaaS, I wanted to own features end to end across both the user interface and backend services on a large enterprise fleet platform.',
    approach:
      'At Flipdish, I led the Portal team, moved the application to microfrontends, built a dashboard used by 10k+ users and created 50+ Material UI components while raising automated test coverage. At Hertz, I moved into full-stack work end to end—React and TypeScript on the front end, Node.js and AWS on the back end—while reviewing code across a 21-engineer group and mentoring a junior engineer for eight months.',
    result:
      'At Flipdish, moving to microfrontends improved performance by about 40%, test coverage grew from 20% to 85% with about 45% fewer bugs, and the 50+ MUI components cut delivery timelines by about 30%. At Hertz, I have authored 429 pull requests and reviewed 340+ pull requests for 21 engineers while shipping full-stack end to end, and mentored a junior engineer for eight months.',
  },
];
