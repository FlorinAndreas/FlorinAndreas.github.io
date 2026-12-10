interface AgentPipelineDiagramProps {
  compact?: boolean;
}

const PIPELINE_STEPS = [
  { id: 'ticket', kind: 'io', label: 'Ticket', detail: 'Input scope' },
  { id: 'build', kind: 'agent', label: 'Build agent', detail: 'Single PR + CI' },
  { id: 'review', kind: 'agent', label: 'Review agent', detail: 'Line-by-line verdict' },
  { id: 'fix', kind: 'agent', label: 'Fix agent', detail: 'Addresses comments' },
  {
    id: 'verify',
    kind: 'verify',
    label: 'Verify agent',
    detail: 'Lint · types · unit · integration · e2e',
  },
  { id: 'release', kind: 'agent', label: 'Release prep', detail: 'Release paperwork' },
  { id: 'merge', kind: 'human', label: 'Human merges', detail: 'Final sign-off' },
] as const;

export function AgentPipelineDiagram({ compact = false }: AgentPipelineDiagramProps) {
  return (
    <div className={`pipeline-wrapper ${compact ? 'pipeline-compact' : ''}`}>
      {/* Desktop / wide inline SVG pipeline */}
      <div className="pipeline-desktop" aria-hidden="true">
        <svg
          viewBox="0 0 920 156"
          width="100%"
          height="auto"
          className="pipeline-svg"
          role="img"
          aria-label="AI agent pull request pipeline: Ticket to Build agent, Review agent, Fix agent, Verify agent running lint, types, unit, integration and e2e tests, Release prep, and Human merges"
        >
          <defs>
            <marker
              id="pipeline-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" className="svg-arrow-head" />
            </marker>
          </defs>

          {/* Connecting lines */}
          <line x1="88" y1="62" x2="112" y2="62" className="svg-connector" markerEnd="url(#pipeline-arrow)" />
          <line x1="216" y1="62" x2="240" y2="62" className="svg-connector" markerEnd="url(#pipeline-arrow)" />
          <line x1="344" y1="62" x2="368" y2="62" className="svg-connector" markerEnd="url(#pipeline-arrow)" />
          <line x1="472" y1="62" x2="496" y2="62" className="svg-connector" markerEnd="url(#pipeline-arrow)" />
          <line x1="654" y1="62" x2="678" y2="62" className="svg-connector" markerEnd="url(#pipeline-arrow)" />
          <line x1="782" y1="62" x2="806" y2="62" className="svg-connector" markerEnd="url(#pipeline-arrow)" />

          {/* 1. Ticket */}
          <g transform="translate(8, 28)">
            <rect width="80" height="68" rx="10" className="svg-node svg-node-io" />
            <text x="40" y="30" textAnchor="middle" className="svg-tag">START</text>
            <text x="40" y="50" textAnchor="middle" className="svg-title">Ticket</text>
          </g>

          {/* 2. Build agent */}
          <g transform="translate(116, 28)">
            <rect width="100" height="68" rx="10" className="svg-node svg-node-agent" />
            <text x="50" y="25" textAnchor="middle" className="svg-tag">AGENT 1</text>
            <text x="50" y="44" textAnchor="middle" className="svg-title">Build</text>
            <text x="50" y="59" textAnchor="middle" className="svg-sub">PR + CI</text>
          </g>

          {/* 3. Review agent */}
          <g transform="translate(244, 28)">
            <rect width="100" height="68" rx="10" className="svg-node svg-node-agent" />
            <text x="50" y="25" textAnchor="middle" className="svg-tag">AGENT 2</text>
            <text x="50" y="44" textAnchor="middle" className="svg-title">Review</text>
            <text x="50" y="59" textAnchor="middle" className="svg-sub">Line verdict</text>
          </g>

          {/* 4. Fix agent */}
          <g transform="translate(372, 28)">
            <rect width="100" height="68" rx="10" className="svg-node svg-node-agent" />
            <text x="50" y="25" textAnchor="middle" className="svg-tag">AGENT 3</text>
            <text x="50" y="44" textAnchor="middle" className="svg-title">Fix</text>
            <text x="50" y="59" textAnchor="middle" className="svg-sub">PR comments</text>
          </g>

          {/* 5. Verify agent (highlighted — most important step) */}
          <g transform="translate(500, 18)">
            <rect width="154" height="88" rx="12" className="svg-node svg-node-verify" />
            <text x="77" y="23" textAnchor="middle" className="svg-tag svg-tag-accent">AGENT 4 · KEY STEP</text>
            <text x="77" y="43" textAnchor="middle" className="svg-title svg-title-accent">Verify agent</text>
            <text x="77" y="61" textAnchor="middle" className="svg-sub">lint · types · unit</text>
            <text x="77" y="76" textAnchor="middle" className="svg-sub">integration · e2e</text>
          </g>

          {/* Evidence callout under Verify */}
          <text x="577" y="132" textAnchor="middle" className="svg-caption">
            Posts verification evidence at the top of the PR
          </text>

          {/* 6. Release prep */}
          <g transform="translate(682, 28)">
            <rect width="100" height="68" rx="10" className="svg-node svg-node-agent" />
            <text x="50" y="25" textAnchor="middle" className="svg-tag">AGENT 5</text>
            <text x="50" y="44" textAnchor="middle" className="svg-title">Release</text>
            <text x="50" y="59" textAnchor="middle" className="svg-sub">Paperwork</text>
          </g>

          {/* 7. Human merges */}
          <g transform="translate(810, 28)">
            <rect width="102" height="68" rx="10" className="svg-node svg-node-human" />
            <text x="51" y="25" textAnchor="middle" className="svg-tag svg-tag-human">FINAL</text>
            <text x="51" y="44" textAnchor="middle" className="svg-title">Human</text>
            <text x="51" y="59" textAnchor="middle" className="svg-sub">Merges PR</text>
          </g>
        </svg>
      </div>

      {/* Accessible / mobile vertical pipeline list */}
      <ol
        className="pipeline-mobile"
        aria-label="AI agent pull request pipeline steps"
      >
        {PIPELINE_STEPS.map((step, index) => (
          <li key={step.id} className={`pipeline-step pipeline-step-${step.kind}`}>
            <span className="pipeline-step-index" aria-hidden="true">
              {index + 1}
            </span>
            <div className="pipeline-step-copy">
              <span className="pipeline-step-label">{step.label}</span>
              <span className="pipeline-step-detail">{step.detail}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
