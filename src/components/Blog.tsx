import { BLOG_INDEX_PATH, blogPostPath, formatPostDate, type BlogPost } from '../lib/blogPost';
import { ArrowRightIcon } from './Icons';

export function BlogIndex({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="blog-index fade-in" aria-labelledby="blog-heading">
      <p className="eyebrow">Blog</p>
      <h1 id="blog-heading" className="blog-index-title">
        Notes on building software
      </h1>
      <p className="blog-index-intro">
        What I learn shipping frontend, backend and the bits in between.
      </p>

      <ul className="blog-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={blogPostPath(post.slug)} className="blog-list-link">
              <time className="blog-date" dateTime={post.date}>
                {formatPostDate(post.date)}
              </time>
              <span className="blog-list-title">{post.title}</span>
              <span className="blog-list-description">{post.description}</span>
              <span className="blog-read-more">
                Read post <ArrowRightIcon />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlogPostView({ post }: { post: BlogPost }) {
  return (
    <article className="blog-post fade-in" aria-labelledby="post-title">
      <a href={BLOG_INDEX_PATH} className="back-button blog-back">
        ← All posts
      </a>
      <header className="blog-post-header">
        <time className="blog-date" dateTime={post.date}>
          {formatPostDate(post.date)}
        </time>
        <h1 id="post-title" className="blog-post-title">
          {post.title}
        </h1>
        <p className="blog-post-description">{post.description}</p>
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}

export function BlogNotFound() {
  return (
    <section className="blog-index fade-in">
      <p className="eyebrow">Blog</p>
      <h1 className="blog-index-title">Post not found</h1>
      <p className="blog-index-intro">
        That post doesn&apos;t exist. <a href={BLOG_INDEX_PATH}>See all posts</a>.
      </p>
    </section>
  );
}
