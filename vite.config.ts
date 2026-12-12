import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  BLOG_INDEX_PATH,
  blogPostPath,
  formatPostDate,
  parseBlogPost,
  slugFromPath,
  sortNewestFirst,
  type BlogPost,
} from './src/lib/blogPost';

const SITE_URL = 'https://florinandreas.github.io';
const ROOT = fileURLToPath(new URL('.', import.meta.url));
const BLOG_DIR = resolve(ROOT, 'src/content/blog');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setTag(html: string, pattern: RegExp, replacement: string): string {
  if (!pattern.test(html)) {
    throw new Error(`blog prerender: index.html is missing ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`);
  return setTag(html, pattern, `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`);
}

interface PageMeta {
  title: string;
  description: string;
  path: string;
  type: 'website' | 'article';
  publishedTime?: string;
  body: string;
}

function renderPage(template: string, page: PageMeta): string {
  const url = `${SITE_URL}${page.path}`;
  let html = template;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = setMeta(html, 'name', 'description', page.description);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  html = setMeta(html, 'property', 'og:type', page.type);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:image:alt', page.title);
  html = setMeta(html, 'name', 'twitter:title', page.title);
  html = setMeta(html, 'name', 'twitter:description', page.description);
  if (page.publishedTime) {
    html = html.replace(
      '</head>',
      `  <meta property="article:published_time" content="${page.publishedTime}" />\n  </head>`,
    );
  }
  // Static content for crawlers and no-JS readers; React replaces it on mount.
  return setTag(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"><main id="main-content" class="container main-content">${page.body}</main></div>`,
  );
}

function postListBody(posts: BlogPost[]): string {
  const items = posts
    .map(
      (post) => `<li><a class="blog-list-link" href="${blogPostPath(post.slug)}">` +
        `<time class="blog-date" datetime="${post.date}">${formatPostDate(post.date)}</time>` +
        `<span class="blog-list-title">${escapeHtml(post.title)}</span>` +
        `<span class="blog-list-description">${escapeHtml(post.description)}</span></a></li>`,
    )
    .join('');
  return `<section class="blog-index"><p class="eyebrow">Blog</p>` +
    `<h1 class="blog-index-title">Notes on building software</h1>` +
    `<ul class="blog-list">${items}</ul></section>`;
}

function postBody(post: BlogPost): string {
  return `<article class="blog-post"><a class="back-button blog-back" href="${BLOG_INDEX_PATH}">← All posts</a>` +
    `<header class="blog-post-header"><time class="blog-date" datetime="${post.date}">${formatPostDate(post.date)}</time>` +
    `<h1 class="blog-post-title">${escapeHtml(post.title)}</h1>` +
    `<p class="blog-post-description">${escapeHtml(post.description)}</p></header>` +
    `<div class="prose">${post.html}</div></article>`;
}

// Writes dist/blog/index.html and dist/blog/<slug>/index.html so every blog URL
// is a real file on GitHub Pages (works on direct load and refresh, and is
// indexable), each with its own title, description and Open Graph tags.
function blogPrerender(): Plugin {
  return {
    name: 'blog-prerender',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir ?? resolve(ROOT, 'dist');
      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      const posts = sortNewestFirst(
        readdirSync(BLOG_DIR)
          .filter((file) => file.endsWith('.md'))
          .map((file) => parseBlogPost(slugFromPath(file), readFileSync(join(BLOG_DIR, file), 'utf8'))),
      );

      const write = (path: string, html: string) => {
        const dir = join(outDir, path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), html);
      };

      write(
        BLOG_INDEX_PATH,
        renderPage(template, {
          title: 'Blog — Florin Andreas',
          description: 'Notes from Florin Andreas on frontend, full-stack and AWS engineering.',
          path: BLOG_INDEX_PATH,
          type: 'website',
          body: postListBody(posts),
        }),
      );
      for (const post of posts) {
        write(
          blogPostPath(post.slug),
          renderPage(template, {
            title: `${post.title} — Florin Andreas`,
            description: post.description,
            path: blogPostPath(post.slug),
            type: 'article',
            publishedTime: post.date,
            body: postBody(post),
          }),
        );
      }
    },
  };
}

// The site is served from the domain root (florinandreas.github.io), so an
// absolute base lets nested blog pages load the same /assets/* bundle.
export default defineConfig({
  plugins: [react(), blogPrerender()],
  base: '/',
});
