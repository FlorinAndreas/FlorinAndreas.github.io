import { useEffect, useRef } from 'react';
import { CASE_STUDIES, type CaseStudy } from '../data/caseStudies';
import { AgentPipelineDiagram } from './AgentPipelineDiagram';
import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon, GitHubIcon } from './Icons';

interface CaseStudyDetailProps {
  study: CaseStudy;
  onBack: () => void;
  onSelectStudy: (slug: string) => void;
}

export function CaseStudyDetail({
  study,
  onBack,
  onSelectStudy,
}: CaseStudyDetailProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    headingRef.current?.focus();
  }, [study.slug]);

  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === study.slug);
  const previousStudy = currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : null;
  const nextStudy =
    currentIndex >= 0 && currentIndex < CASE_STUDIES.length - 1
      ? CASE_STUDIES[currentIndex + 1]
      : null;

  return (
    <article className="case-study-detail">
      <button type="button" className="back-button" onClick={onBack}>
        <ArrowLeftIcon />
        <span>Back to portfolio</span>
      </button>

      <header className="detail-header">
        <p className="eyebrow">{study.category}</p>
        <h1 ref={headingRef} tabIndex={-1} className="detail-title">
          {study.title}
        </h1>
        <p className="detail-summary">{study.summary}</p>

        <div className="detail-meta">
          <div className="detail-meta-row">
            <span className="detail-meta-label">My role</span>
            <p className="detail-meta-value">{study.myRole}</p>
          </div>
          <div className="detail-meta-row">
            <span className="detail-meta-label">Stack</span>
            <ul className="chip-list" aria-label="Stack">
              {study.stack.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {study.links && (
            <div className="detail-meta-row">
              <span className="detail-meta-label">Links</span>
              <div className="project-links-row">
                {study.links.codeUrl && (
                  <a
                    href={study.links.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-pill"
                  >
                    <GitHubIcon />
                    <span>Code</span>
                    <ExternalLinkIcon />
                  </a>
                )}
                {study.links.liveDemoUrl &&
                  (study.links.liveDemoReady ? (
                    <a
                      href={study.links.liveDemoUrl}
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
            </div>
          )}
        </div>
      </header>

      {study.image && (
        <figure className="detail-image-block">
          <img
            src={study.image.src}
            alt={study.image.alt}
            width={2560}
            height={1734}
            decoding="async"
            className="featured-image"
          />
          {study.image.caption && (
            <figcaption className="detail-image-caption">{study.image.caption}</figcaption>
          )}
        </figure>
      )}

      {study.hasPipelineDiagram && (
        <section className="detail-diagram-block" aria-labelledby="section-pipeline">
          <div className="diagram-header">
            <h2 id="section-pipeline" className="detail-heading">
              Pipeline overview
            </h2>
            <p className="diagram-note">
              Each stage runs with a narrow scope; verification gates the pull request before a human merges.
            </p>
          </div>
          <AgentPipelineDiagram />
        </section>
      )}

      <div className="detail-sections">
        <section className="detail-block" aria-labelledby="section-problem">
          <h2 id="section-problem" className="detail-heading">
            Problem
          </h2>
          <p>{study.problem}</p>
        </section>

        <section className="detail-block" aria-labelledby="section-approach">
          <h2 id="section-approach" className="detail-heading">
            Approach
          </h2>
          <p>{study.approach}</p>
          {study.approachPoints && (
            <ol className="detail-list">
              {study.approachPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          )}
        </section>

        <section className="detail-block" aria-labelledby="section-result">
          <h2 id="section-result" className="detail-heading">
            Result
          </h2>
          <div className="result-metrics-grid">
            {study.resultMetrics.map((metric) => (
              <div key={metric.label} className="result-metric-card">
                <span className="result-metric-value">{metric.value}</span>
                <span className="result-metric-label">{metric.label}</span>
              </div>
            ))}
          </div>
          <p>{study.result}</p>
          {study.lessons && (
            <div className="lessons-box">
              <h3 className="lessons-title">Key lessons</h3>
              <ul className="lessons-list">
                {study.lessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      <nav className="detail-pager" aria-label="Case study navigation">
        {previousStudy ? (
          <a
            href={`#case-study/${previousStudy.slug}`}
            className="pager-link"
            onClick={(event) => {
              event.preventDefault();
              onSelectStudy(previousStudy.slug);
            }}
          >
            <span className="pager-label">
              <ArrowLeftIcon /> Previous case study
            </span>
            <span className="pager-title">{previousStudy.title}</span>
          </a>
        ) : (
          <div />
        )}

        {nextStudy && (
          <a
            href={`#case-study/${nextStudy.slug}`}
            className="pager-link pager-link-next"
            onClick={(event) => {
              event.preventDefault();
              onSelectStudy(nextStudy.slug);
            }}
          >
            <span className="pager-label">
              Next case study <ArrowRightIcon />
            </span>
            <span className="pager-title">{nextStudy.title}</span>
          </a>
        )}
      </nav>
    </article>
  );
}
