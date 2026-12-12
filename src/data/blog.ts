import { parseBlogPost, slugFromPath, sortNewestFirst, type BlogPost } from '../lib/blogPost';

// Every Markdown file in src/content/blog becomes a post at /blog/<file-name>/.
const sources = import.meta.glob<string>('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const BLOG_POSTS: BlogPost[] = sortNewestFirst(
  Object.entries(sources).map(([path, source]) => parseBlogPost(slugFromPath(path), source)),
);
