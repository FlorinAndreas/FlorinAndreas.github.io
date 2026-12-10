export interface WritingEntry {
  title: string;
  publication: string;
  date: string;
  url: string;
}

// Add new posts at the top of this array to display them in the Writing section.
export const WRITING_ENTRIES: WritingEntry[] = [
  {
    title: 'I built a team of AI agents that help me ship code',
    publication: 'LinkedIn',
    date: 'Dec 2026',
    url: 'https://www.linkedin.com/in/florin-andreas/recent-activity/all/',
  },
];
