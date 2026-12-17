import {
  aiWorkflow,
  hasAiWorkflowContent,
  collaboration,
  hasCollaborationContent,
  now,
  hasNowContent,
} from '../../data/hiringData';
import { isPlaceholder } from '../../data/siteConfig';
import Val from '../Val';
import { Section } from '../ui';

const Row = ({ label, children }) => (
  <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
    <dt className="font-mono text-[13px] text-muted">{label}</dt>
    <dd className="m-0 text-[15px] leading-[1.6]">{children}</dd>
  </div>
);

export const AiWorkflowSection = () => {
  if (!hasAiWorkflowContent) return null;

  return (
    <Section
      id="ai-workflow"
      eyebrow="Process"
      title="How I use AI in my workflow"
      description={aiWorkflow.summary}
    >
      <dl className="m-0 max-w-2xl border-b border-border">
        <Row label="What I delegate">
          <ul className="m-0 space-y-2 pl-5">
            {aiWorkflow.delegate.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Row>
        <Row label="What I review myself">
          <ul className="m-0 space-y-2 pl-5">
            {aiWorkflow.reviewMyself.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Row>
      </dl>
    </Section>
  );
};

export const CollaborationSection = () => {
  if (!hasCollaborationContent) return null;

  return (
    <Section
      id="collaboration"
      eyebrow="Teamwork"
      title="Collaboration"
      description="Pull requests, code reviews, documentation, and open-source work."
    >
      <ul className="m-0 max-w-2xl list-none border-b border-border p-0">
        {collaboration.map((item, i) => (
          <li
            key={i}
            className="grid gap-1 border-t border-border py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
          >
            <span className="font-mono text-[13px] text-muted">{item.type}</span>
            <div className="space-y-1">
              <p className="font-medium text-fg">
                {isPlaceholder(item.href) ? (
                  <Val v={item.title} />
                ) : (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <Val v={item.title} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </p>
              <p className="text-[14px] text-muted">
                <Val v={item.note} />
              </p>
              {isPlaceholder(item.href) && (
                <p className="text-[14px]">
                  <Val v={item.href} />
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export const NowSection = () => {
  if (!hasNowContent) return null;

  return (
    <Section
      id="now"
      eyebrow={`${now.quarter} · Updated ${now.updated}`}
      title="Now"
    >
      <dl className="m-0 max-w-2xl border-b border-border">
        <Row label="Building">
          <ul className="m-0 space-y-2 pl-5">
            {now.building.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Row>
        <Row label="Learning">
          <ul className="m-0 space-y-2 pl-5">
            {now.learning.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Row>
      </dl>
    </Section>
  );
};
