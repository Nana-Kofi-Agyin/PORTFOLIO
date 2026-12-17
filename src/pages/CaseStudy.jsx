import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { getProject } from '../data/projectsData';
import { Link } from '../router';
import { MernDiagram } from '../components/Diagrams';
import Val from '../components/Val';
import { BrandIcon, Container, Tag } from '../components/ui';

const CaseSection = ({ id, title, children }) => (
  <section aria-labelledby={id} className="mt-12 border-t border-border pt-10 max-w-3xl">
    <h2 id={id} className="text-[24px] leading-[1.25] tracking-[-0.02em]">
      {title}
    </h2>
    <div className="mt-4 space-y-4 text-[16px] leading-[1.6] text-fg">{children}</div>
  </section>
);

const MetaRow = ({ label, children }) => (
  <div className="grid gap-1 border-t border-border py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
    <dt className="font-mono text-[13px] text-muted">{label}</dt>
    <dd className="m-0 text-[15px] text-fg">{children}</dd>
  </div>
);

const CaseStudy = ({ slug }) => {
  const p = getProject(slug);

  useEffect(() => {
    document.title = p
      ? `${p.title} | Case study | Nana Kofi Agyin`
      : 'Project not found | Nana Kofi Agyin';
  }, [p]);

  if (!p) {
    return (
      <Container className="py-20">
        <h1>Project not found</h1>
        <p className="mt-4 text-muted">
          This case study does not exist or is not published yet.
        </p>
        <p className="mt-6">
          <Link to="/#work" className="inline-flex items-center gap-1.5 text-[14px] font-medium">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </p>
      </Container>
    );
  }

  return (
    <article className="py-12 sm:py-20">
      <Container>
        <p>
          <Link
            to="/#work"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-muted no-underline hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </p>

        <header className="mt-6 max-w-3xl">
          <p className="font-mono text-[13px] text-muted">{p.timeline}</p>
          <h1 className="mt-2">{p.title}</h1>
          <p className="mt-4 text-[20px] leading-[1.5] text-muted">{p.summary}</p>
        </header>

        <dl className="mt-10 m-0 max-w-3xl border-b border-border">
          <MetaRow label="My role">
            <Val v={p.role} />
          </MetaRow>
          <MetaRow label="Stack">
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {p.stack.map((tech) => (
                <li key={tech}>
                  <Tag tone="muted">{tech}</Tag>
                </li>
              ))}
            </ul>
          </MetaRow>
          <MetaRow label="Links">
            <span className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 no-underline hover:text-accent"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 no-underline hover:text-accent"
                >
                  <BrandIcon icon={siGithub} size={15} />
                  <span>Code</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </span>
          </MetaRow>
        </dl>

        <CaseSection id="problem" title="Problem">
          <p>
            <Val v={p.problem} />
          </p>
        </CaseSection>

        <CaseSection id="role" title="My role">
          <p>
            <Val v={p.built} />
          </p>
        </CaseSection>

        <CaseSection id="stack-why" title="Stack and why">
          <p>
            <Val v={p.stackWhy || p.stack.join(', ')} />
          </p>
          {p.diagram === 'mern' && (
            <figure className="mt-6 m-0">
              <MernDiagram />
              <figcaption className="mt-2 font-mono text-[13px] text-muted">
                <Val v="[PLACEHOLDER: confirm this diagram matches the real architecture, then remove this note]" />
              </figcaption>
            </figure>
          )}
        </CaseSection>

        <CaseSection id="decisions" title="Key technical decisions">
          <ul className="m-0 list-none space-y-6 p-0">
            {p.decisions.map((d, i) => (
              <li
                key={i}
                className="rounded-[var(--radius-md)] border border-border bg-surface p-5"
              >
                <h3 className="text-[16px] font-semibold text-fg">
                  <Val v={d.decision} />
                </h3>
                <p className="mt-2 text-[15px] text-muted">
                  <span className="font-mono text-[13px] text-fg">Trade-off: </span>
                  <Val v={d.tradeoff} />
                </p>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection id="result" title="Result or what I learned">
          <p>
            <Val v={p.outcome} />
          </p>
          {p.debuggingStory && (
            <p className="text-muted">
              <span className="font-mono text-[13px] text-fg">Debugging note: </span>
              <Val v={p.debuggingStory} />
            </p>
          )}
        </CaseSection>

        <section
          aria-labelledby="gallery-heading"
          className="mt-12 border-t border-border pt-10"
        >
          <h2
            id="gallery-heading"
            className="text-[24px] leading-[1.25] tracking-[-0.02em]"
          >
            Screenshot gallery
          </h2>

          <div
            className={`mt-6 grid gap-6 ${
              p.screenshots.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl grid-cols-1'
            }`}
          >
            {p.screenshots.map((shot, idx) => (
              <figure
                key={shot.src}
                className="m-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface"
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
                {shot.caption && (
                  <figcaption className="border-t border-border bg-bg px-4 py-3 font-mono text-[13px] text-muted">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          {p.screenshots.length < 2 && (
            <p className="mt-4 text-[14px]">
              <Val v="[PLACEHOLDER: add 1 to 3 more real screenshots]" />
            </p>
          )}
        </section>
      </Container>
    </article>
  );
};

export default CaseStudy;
