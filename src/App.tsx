import { useEffect, useState } from 'react';
import { AgentPipelineDiagram } from './components/AgentPipelineDiagram';
import { BlogIndex, BlogNotFound, BlogPostView } from './components/Blog';
import { CaseStudyDetail } from './components/CaseStudyDetail';
import { Header } from './components/Header';
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './components/Icons';
import { BLOG_POSTS } from './data/blog';
import { CASE_STUDIES } from './data/caseStudies';
import { CONTACT_EMAIL, EXPERIENCE, PROFILE, PROOF_METRICS } from './data/profile';
import { SKILL_GROUPS } from './data/skills';
import { WRITING_ENTRIES } from './data/writing';
import { BLOG_INDEX_PATH, blogPostPath, formatPostMonth, type BlogPost } from './lib/blogPost';

type Theme = 'light' | 'dark';

type Route =
  | { kind: 'home' }
  | { kind: 'blog-index' }
  | { kind: 'blog-post'; post: BlogPost }
  | { kind: 'blog-not-found' };

// Blog pages are real URLs (prerendered to dist/blog/** at build time), so the
// route is read once from the path; links between pages are normal navigations.
function getRoute(): Route {
  const match = /^\/blog(?:\/([^/]+))?\/?$/.exec(window.location.pathname);
  if (!match) {
    return { kind: 'home' };
  }
  if (!match[1]) {
    return { kind: 'blog-index' };
  }
  const post = BLOG_POSTS.find((candidate) => candidate.slug === match[1]);
  return post ? { kind: 'blog-post', post } : { kind: 'blog-not-found' };
}

// Blog posts first (newest first), then external writing.
const WRITING_LIST = [
  ...BLOG_POSTS.map((post) => ({
    title: post.title,
    publication: 'Blog',
    date: formatPostMonth(post.date),
    url: blogPostPath(post.slug),
    external: false,
  })),
  ...WRITING_ENTRIES.map((entry) => ({ ...entry, external: true })),
];

const CASE_STUDY_PREFIX = '#case-study/';

function getSlugFromHash(): string | null {
  const hash = window.location.hash;
  if (!hash.startsWith(CASE_STUDY_PREFIX)) {
    return null;
  }
  const slug = hash.slice(CASE_STUDY_PREFIX.length);
  return CASE_STUDIES.some((study) => study.slug === slug) ? slug : null;
}

function getInitialTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') {
    return attr;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [route] = useState<Route>(getRoute);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeCaseStudySlug, setActiveCaseStudySlug] = useState<string | null>(
    getSlugFromHash,
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveCaseStudySlug(getSlugFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Links from blog pages land on /#section; scroll there once the page has rendered.
  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (route.kind !== 'home' || !sectionId || sectionId.startsWith('case-study/')) {
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView();
  }, [route.kind]);

  const activeCaseStudy = activeCaseStudySlug
    ? CASE_STUDIES.find((study) => study.slug === activeCaseStudySlug) ?? null
    : null;

  const openCaseStudy = (slug: string) => {
    window.history.pushState(null, '', `${CASE_STUDY_PREFIX}${slug}`);
    setActiveCaseStudySlug(slug);
  };

  const closeCaseStudy = (targetSectionId = 'case-studies') => {
    window.history.pushState(null, '', `#${targetSectionId}`);
    setActiveCaseStudySlug(null);
    requestAnimationFrame(() => {
      if (targetSectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(targetSectionId)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const navigateToSection = (sectionId: string) => {
    if (route.kind !== 'home') {
      window.location.assign(sectionId === 'top' ? '/' : `/#${sectionId}`);
      return;
    }
    if (activeCaseStudySlug) {
      closeCaseStudy(sectionId);
      return;
    }
    if (sectionId === 'top') {
      window.history.pushState(null, '', '#');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState(null, '', `#${sectionId}`);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const emailHref = `mailto:${CONTACT_EMAIL}`;
  const featuredStudies = CASE_STUDIES.filter((study) => study.featured);
  const secondaryStudies = CASE_STUDIES.filter((study) => !study.featured);

  return (
    <div id="top" className="page-shell">
      <div className="ambient-backdrop" aria-hidden="true" />
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onNavigateSection={navigateToSection}
        isHome={route.kind === 'home'}
      />

      <main id="main-content" className="container main-content">
        {route.kind === 'blog-index' ? (
          <BlogIndex posts={BLOG_POSTS} />
        ) : route.kind === 'blog-post' ? (
          <BlogPostView post={route.post} />
        ) : route.kind === 'blog-not-found' ? (
          <BlogNotFound />
        ) : activeCaseStudy ? (
          <CaseStudyDetail
            study={activeCaseStudy}
            onBack={() => closeCaseStudy('case-studies')}
            onSelectStudy={openCaseStudy}
          />
        ) : (
          <>
            <section className="hero fade-in" aria-labelledby="hero-title">
              <div className="hero-badges">
                <span className="location-pill">
                  <MapPinIcon />
                  <span>{PROFILE.location}</span>
                </span>
              </div>

              <h1 id="hero-title" className="hero-title">
                {PROFILE.name}
              </h1>
              <p className="hero-positioning">{PROFILE.positioning}</p>
              <p className="hero-current">
                <span className="mono-label">currently:</span> {PROFILE.currently}
              </p>
              <p className="hero-stack">{PROFILE.stackSummary}</p>

              <div className="hero-actions">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={emailHref}
                  className="button button-secondary"
                  title={`Email ${PROFILE.name}`}
                >
                  <MailIcon />
                  <span>Email</span>
                </a>
              </div>
            </section>

            <section className="proof-strip fade-in" aria-label="Key career numbers">
              <dl className="proof-grid">
                {PROOF_METRICS.map((metric) => (
                  <div key={metric.label} className="proof-item">
                    <dd className="proof-value">{metric.value}</dd>
                    <dt className="proof-label">{metric.label}</dt>
                    <span className="proof-context">{metric.context}</span>
                  </div>
                ))}
              </dl>
            </section>

            <section
              id="case-studies"
              className="section"
              aria-labelledby="case-studies-heading"
            >
              <div className="section-header">
                <h2 id="case-studies-heading" className="section-title">
                  Case studies
                </h2>
                <p className="section-subtitle">
                  Selected work written in Problem, Approach and Result format.
                </p>
              </div>

              {featuredStudies.map((featuredStudy) => (
                <article key={featuredStudy.slug} className="featured-case-card">
                  <div className="featured-case-top">
                    <div className="featured-case-copy">
                      <p className="eyebrow">{featuredStudy.category}</p>
                      <h3 className="featured-case-title">{featuredStudy.title}</h3>
                      <p className="featured-case-summary">{featuredStudy.summary}</p>
                    </div>

                    <a
                      href={`${CASE_STUDY_PREFIX}${featuredStudy.slug}`}
                      className="button button-secondary featured-read-btn"
                      onClick={(event) => {
                        event.preventDefault();
                        openCaseStudy(featuredStudy.slug);
                      }}
                    >
                      <span>Read case study</span>
                      <ArrowRightIcon />
                    </a>
                  </div>

                  {featuredStudy.image && (
                    <figure className="featured-image-frame">
                      <img
                        src={featuredStudy.image.src}
                        alt={featuredStudy.image.alt}
                        width={2560}
                        height={1734}
                        loading="lazy"
                        decoding="async"
                        className="featured-image"
                      />
                    </figure>
                  )}

                  {featuredStudy.hasPipelineDiagram && (
                    <div className="featured-diagram-container">
                      <AgentPipelineDiagram compact />
                    </div>
                  )}

                  <div className="featured-case-footer">
                    <ul className="featured-highlights">
                      {featuredStudy.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>

                    {featuredStudy.links && (
                      <div className="project-links-row">
                        {featuredStudy.links.codeUrl && (
                          <a
                            href={featuredStudy.links.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-pill"
                          >
                            <GitHubIcon />
                            <span>Code</span>
                            <ExternalLinkIcon />
                          </a>
                        )}
                        {featuredStudy.links.liveDemoUrl &&
                          (featuredStudy.links.liveDemoReady ? (
                            <a
                              href={featuredStudy.links.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-link-pill"
                            >
                              <span>Live demo</span>
                              <ExternalLinkIcon />
                            </a>
                          ) : (
                            <span
                              className="project-link-pill project-link-disabled"
                              aria-disabled="true"
                            >
                              <span>Live demo</span>
                              <span className="coming-soon-tag">coming soon</span>
                            </span>
                          ))}
                      </div>
                    )}

                    <a
                      href={`${CASE_STUDY_PREFIX}${featuredStudy.slug}`}
                      className="case-card-link featured-mobile-link"
                      onClick={(event) => {
                        event.preventDefault();
                        openCaseStudy(featuredStudy.slug);
                      }}
                    >
                      <span>Read case study</span>
                      <ArrowRightIcon />
                    </a>
                  </div>
                </article>
              ))}

              <div className="case-study-grid">
                {secondaryStudies.map((study) => (
                  <article key={study.slug} className="case-card">
                    <div className="case-card-body">
                      <p className="eyebrow">{study.category}</p>
                      <h3 className="case-card-title">{study.title}</h3>
                      <p className="case-card-summary">{study.summary}</p>
                      <ul className="case-highlights">
                        {study.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href={`${CASE_STUDY_PREFIX}${study.slug}`}
                      className="case-card-link"
                      onClick={(event) => {
                        event.preventDefault();
                        openCaseStudy(study.slug);
                      }}
                    >
                      <span>Read case study</span>
                      <ArrowRightIcon />
                    </a>
                  </article>
                ))}
              </div>
            </section>

            <section
              id="experience"
              className="section"
              aria-labelledby="experience-heading"
            >
              <div className="section-header">
                <h2 id="experience-heading" className="section-title">
                  Experience
                </h2>
                <p className="section-subtitle">
                  From hospitality to intern to Senior Software Engineer.
                </p>
              </div>

              <ol className="timeline">
                {EXPERIENCE.map((entry) => (
                  <li
                    key={entry.company}
                    className={`timeline-item ${entry.current ? 'timeline-item-current' : ''}`}
                  >
                    <div className="timeline-marker" aria-hidden="true" />
                    <div className="timeline-card">
                      <div className="timeline-company-row">
                        <h3 className="timeline-company">{entry.company}</h3>
                        {entry.current && <span className="current-pill">Current</span>}
                      </div>
                      {entry.summary && (
                        <p className="timeline-summary">{entry.summary}</p>
                      )}
                      <ul className="timeline-roles">
                        {entry.roles.map((role) => (
                          <li key={`${role.title}-${role.period}`} className="timeline-role">
                            <span className="timeline-role-title">
                              {role.title}
                              {role.note ? (
                                <span className="timeline-role-note"> · {role.note}</span>
                              ) : null}
                            </span>
                            <span className="timeline-role-period">{role.period}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="about" className="section" aria-labelledby="about-heading">
              <div className="section-header">
                <h2 id="about-heading" className="section-title">
                  About
                </h2>
              </div>

              <div className="about-grid">
                <div className="about-copy">
                  {PROFILE.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <dl className="facts-card">
                  {PROFILE.quickFacts.map((fact) => (
                    <div key={fact.label} className="fact-row">
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            <section id="skills" className="section" aria-labelledby="skills-heading">
              <div className="section-header">
                <h2 id="skills-heading" className="section-title">
                  Skills
                </h2>
              </div>

              <div className="skills-grid">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.name} className="skill-group">
                    <h3 className="skill-group-title">{group.name}</h3>
                    <ul className="chip-list" aria-label={group.name}>
                      {group.items.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section id="writing" className="section" aria-labelledby="writing-heading">
              <div className="section-header section-header-row">
                <h2 id="writing-heading" className="section-title">
                  Writing
                </h2>
                <a href={BLOG_INDEX_PATH} className="section-link">
                  All blog posts <ArrowRightIcon />
                </a>
              </div>

              <ul className="writing-list">
                {WRITING_LIST.map((entry) => (
                  <li key={`${entry.title}-${entry.date}`} className="writing-item">
                    <a
                      href={entry.url}
                      {...(entry.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="writing-link"
                    >
                      <div className="writing-text">
                        <span className="writing-title">{entry.title}</span>
                        <span className="writing-meta">
                          {entry.publication}, {entry.date}
                        </span>
                      </div>
                      <span className="writing-icon" aria-hidden="true">
                        {entry.external ? <ExternalLinkIcon /> : <ArrowRightIcon />}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="section" aria-labelledby="contact-heading">
              <div className="contact-cta">
                <div className="contact-cta-copy">
                  <p className="eyebrow">Contact</p>
                  <h2 id="contact-heading" className="contact-cta-title">
                    Let&apos;s talk
                  </h2>
                  <p className="contact-cta-text">
                    Want to talk about building software, AI agent workflows or anything
                    on this site? Get in touch.
                  </p>
                  <p className="contact-email-mono">{CONTACT_EMAIL}</p>
                </div>

                <div className="contact-cta-actions">
                  <a href={emailHref} className="button button-primary">
                    <MailIcon />
                    <span>Email me</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-secondary"
                  >
                    <LinkedInIcon />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-note">{PROFILE.name}</p>
          <div className="footer-links">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
