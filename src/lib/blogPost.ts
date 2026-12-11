// Pure helpers shared by the browser bundle and the build-time prerender
// plugin in vite.config.ts. Keep this file free of DOM and Node APIs.
import { marked } from 'marked';

export interface BlogPost {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  description: string;
  /** Rendered HTML body */
  html: string;
}

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export function parseBlogPost(slug: string, source: string): BlogPost {
  const match = FRONT_MATTER.exec(source);
  if (!match) {
    throw new Error(`Blog post "${slug}" is missing front matter`);
  }
  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':');
    if (separator > 0) {
      fields[line.slice(0, separator).trim()] = unquote(line.slice(separator + 1));
    }
  }
  const { title, date, description } = fields;
  if (!title || !date || !description) {
    throw new Error(`Blog post "${slug}" needs title, date and description in front matter`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Blog post "${slug}" date must be YYYY-MM-DD, got "${date}"`);
  }
  const body = source.slice(match[0].length);
  const html = marked.parse(body, { async: false, gfm: true });
  return { slug, title, date, description, html };
}

export function slugFromPath(path: string): string {
  const file = path.split('/').pop() ?? path;
  return file.replace(/\.md$/, '');
}

export function sortNewestFirst(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatPostMonth(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IE', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function blogPostPath(slug: string): string {
  return `/blog/${slug}/`;
}

export const BLOG_INDEX_PATH = '/blog/';
