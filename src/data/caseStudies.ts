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

export interface CaseStudySection {
  id: string;
  heading: string;
  body: string;
  points?: string[];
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
  approachHeading?: string;
  additionalSections?: CaseStudySection[];
  resultHeading?: string;
  resultListTitle?: string;
  resultList?: string[];
  closingSections?: CaseStudySection[];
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
    slug: 'pr-risk-agent',
    featured: true,
    category: 'Featured · Open-source project',
    title: 'pr-risk-agent: a pull request risk agent that waits for human approval',
    summary:
      'A TypeScript agent built with LangGraph.js that reads a pull request diff, flags risks and drafts a report, then pauses until a person approves, revises or rejects it.',
    myRole: 'Sole author',
    stack: [
      'TypeScript',
      'Node.js',
      'LangGraph.js',
      'OpenAI',
      'Groq',
      'Braintrust',
      'GitHub Actions',
      'Zod',
      'Vitest',
    ],
    highlights: [
      'Two diff-analysis tools, with 14 static risk rules',
      'Pauses for a human to approve, revise or reject the report',
      '20 labelled evaluation cases run on every pull request',
    ],
    resultMetrics: [
      {
        value: '20 cases',
        label: '7 high-risk · 6 medium-risk · 7 low-risk diffs',
      },
      {
        value: '100%',
        label: 'All 20 cases in deterministic offline mode',
      },
      {
        value: '100%',
        label: 'All 20 cases live with openai/gpt-oss-120b via Groq, no fallbacks',
      },
      {
        value: '90%',
        label: 'Minimum overall score for the CI gate',
      },
    ],
    links: {
      codeUrl: 'https://github.com/FlorinAndreas/pr-risk-agent',
    },
    problem:
      'pr-proof shows whether the checks on a pull request passed, but it doesn\'t tell a reviewer which parts of the diff need a closer look. I built pr-risk-agent to point the reviewer to changes that deserve attention before a merge. I also wanted a TypeScript agent that I could test in CI, while leaving the final decision to a person.',
    approachHeading: 'What it does',
    approach:
      'pr-risk-agent takes a unified git diff from the command line and drafts a structured report. The report contains a risk level (low, medium or high), a short summary, the risk signals found, the files it refers to and a list of recommended checks. In interactive mode, nothing is finalised until the reviewer responds, and the agent doesn\'t post anything to the pull request.',
    approachPoints: [
      'inspectDiffStats: counts changed files, additions and deletions, identifies sensitive paths such as CI workflows, authentication code, infrastructure and database migrations, and checks whether tests changed.',
      'checkRiskSignals: applies 14 static rules. These cover pull_request_target workflows, write-all permissions, hardcoded secrets, authentication changes without tests, destructive SQL migrations, SQL injection, IAM and infrastructure edits, major dependency bumps and API contract changes, among others.',
      'Report drafting: uses OpenAI or Groq when an API key is configured. Without a key, a deterministic offline analyzer writes the report, so anyone can run the project locally. Every report records whether it came from the LLM, the offline analyzer or an offline fallback after a failed LLM request.',
    ],
    additionalSections: [
      {
        id: 'how-it-works',
        heading: 'How it works',
        body:
          'I modelled the workflow as a LangGraph.js StateGraph with four nodes. The graph always runs both tools before drafting the report; the model writes the report from their output rather than choosing which tools to call. The CLI streams each node\'s update to the terminal as the graph runs.',
        points: [
          'analyze_diff runs inspectDiffStats and then checkRiskSignals, and stores the results in the graph state.',
          'draft_summary writes the report, either from the LLM or from the offline analyzer. Zod validates the report, and files cited by the LLM are removed if they aren\'t in the diff. If the LLM request fails, this step falls back to the offline analyzer and marks the report as a fallback, so it can\'t pass as a model result.',
          'human_approval calls interrupt() and pauses with the draft report. MemorySaver saves the checkpoint for that run, and the reviewer responds with approve, revise or reject. A revision sends the graph back to draft_summary with the reviewer\'s note, then pauses again.',
          'finalize stores the report as approved if the reviewer approves it. If the reviewer rejects it, the run ends as rejected with no final report.',
        ],
      },
    ],
    resultHeading: 'Why evals',
    result:
      'I wrote 20 labelled pull request diffs: 7 high-risk, 6 medium-risk and 7 low-risk. I needed a repeatable way to see whether a change to a rule or the report logic broke an earlier case, and the low-risk cases check that ordinary documentation, styling and test changes don\'t raise false alarms. In deterministic offline mode, the current version scores 100% on all 20 cases across all three scorers. On 31 December 2026 I ran the same 20 cases in live mode with openai/gpt-oss-120b via Groq, and it also scored 100%: all 20 reports came from the model, none fell back to the offline analyzer and none cited a file outside the diff. The graph always runs the two static tools before the model writes the report, so the required signals score mostly measures the static rules. What the live run shows is that the model set the right risk level on all 20 cases and stayed within the diff. The cases are a small, non-adversarial set I wrote for this project, and this was one run with one model. The evals score the drafts before human approval.',
    resultListTitle: 'How the evals work',
    resultList: [
      'Risk level accuracy: full marks for the expected level, half marks for an adjacent level and zero if a high-risk change is rated low or a low-risk change is rated high.',
      'Required signals caught: the fraction of expected risk signals present in the report. When no signals are expected, raising any signal scores zero.',
      'File citation accuracy: the fraction of cited files that actually appear in the diff, which catches hallucinated file paths.',
      'CI: GitHub Actions runs type checking, tests, evals and the build on every pull request, with read-only access to the repository contents. The eval step fails if the overall average drops below 90%. When a Braintrust API key is set, the Braintrust SDK also logs the experiment.',
      'pr-proof: a separate workflow runs the same four checks through FlorinAndreas/pr-proof on every pull request.',
      'Live mode: npm run eval:live runs the 20 cases against a real model and fails if any report fell back to the offline analyzer. It is started by hand with my own API key and is not part of CI.',
    ],
    closingSections: [
      {
        id: 'next',
        heading: 'What I\'d do next',
        body:
          'The live run is done, and the current cases are too easy to separate the model from the rules. The next step is to make the evals harder.',
        points: [
          'Add harder, adversarial cases from real public pull requests to see which risks the static rules miss and where they flag harmless changes.',
          'Build a version where the LLM has to find the risks without the static tools, to measure the model on its own.',
          'Deploy the agent, for example on Render or on AWS Lambda with AWS CDK, and replace MemorySaver with persistent storage so a paused review survives a restart.',
        ],
      },
    ],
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
