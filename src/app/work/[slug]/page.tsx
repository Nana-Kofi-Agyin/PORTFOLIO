import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProjectBySlug, projects } from '@/content';
import { Container, ContentNeeded, ExternalLink, isTodoValue, Tag } from '@/components/ui';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjZTVlNWUwIi8+PC9zdmc+';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project not found' };
  }
  const canonical = `/work/${project.slug}`;
  return {
    title: project.title,
    description: project.oneLineOutcome,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      url: canonical,
      title: `${project.title} | Nana Kofi Agyin`,
      description: project.oneLineOutcome,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Nana Kofi Agyin`,
      description: project.oneLineOutcome,
    },
  };
}

function CaseSection({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-12 max-w-3xl border-t border-border pt-8">
      <h2 id={id} className="text-[var(--text-xl)] font-semibold leading-[1.3] tracking-[-0.02em]">
        {heading}
      </h2>
      <div className="mt-4 space-y-4 text-[var(--text-base)] leading-[1.65] text-fg">
        {children}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  const hasLive = Boolean(project.links.live && !isTodoValue(project.links.live));
  const hasCode = Boolean(project.links.code && !isTodoValue(project.links.code));

  return (
    <main id="main" className="animate-enter py-12 md:py-16">
      <Container>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[var(--text-sm)] text-muted">
          <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center text-muted no-underline hover:text-fg"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/#work"
                className="inline-flex min-h-11 items-center text-muted no-underline hover:text-fg"
              >
                Selected work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="inline-flex min-h-11 items-center text-fg">
              {project.title}
            </li>
          </ol>
        </nav>

        {/* Title & Summary */}
        <header className="max-w-3xl">
          <h1>{project.title}</h1>
          <p className="mt-4 text-[var(--text-lg)] leading-[1.6] text-muted">
            {project.oneLineOutcome}
          </p>
        </header>

        {/* Meta row: role, timeframe, stack, links */}
        <dl className="mt-8 m-0 max-w-3xl border-b border-border">
          <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-mono text-[var(--text-sm)] text-muted">Role</dt>
            <dd className="m-0 text-[var(--text-base)] text-fg">
              <ContentNeeded value={project.role} />
            </dd>
          </div>
          <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-mono text-[var(--text-sm)] text-muted">Timeframe</dt>
            <dd className="m-0 text-[var(--text-base)] text-fg">
              <ContentNeeded value={project.timeline} />
            </dd>
          </div>
          <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-mono text-[var(--text-sm)] text-muted">Stack</dt>
            <dd className="m-0">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag tone="muted">{tech}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          {(hasLive || hasCode) && (
            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="font-mono text-[var(--text-sm)] text-muted">Links</dt>
              <dd className="m-0 flex flex-wrap items-center gap-6 text-[var(--text-sm)] font-medium">
                {hasLive && <ExternalLink href={project.links.live}>Live</ExternalLink>}
                {hasCode && <ExternalLink href={project.links.code}>Code</ExternalLink>}
              </dd>
            </div>
          )}
        </dl>

        {/* Case study sections */}
        <CaseSection id="problem" heading="Problem">
          <p>
            <ContentNeeded value={project.caseStudy.problem} />
          </p>
        </CaseSection>

        <CaseSection id="my-role" heading="My role">
          <p>
            <ContentNeeded value={project.caseStudy.myRole} />
          </p>
        </CaseSection>

        <CaseSection id="stack-and-why" heading="Stack and why">
          <p>
            <ContentNeeded value={project.caseStudy.stackAndWhy} />
          </p>
        </CaseSection>

        <CaseSection id="key-decisions" heading="Key decisions">
          <ol className="m-0 list-none space-y-4 p-0">
            {project.caseStudy.keyDecisions.map((item, idx) => (
              <li
                key={idx}
                className="rounded-[var(--radius-md)] border border-border bg-surface p-5"
              >
                <p className="font-semibold text-fg">
                  <ContentNeeded value={item.decision} />
                </p>
                <p className="mt-2 text-[var(--text-sm)] leading-[1.6] text-muted">
                  <span className="font-mono text-fg">Trade-off: </span>
                  <ContentNeeded value={item.tradeoff} />
                </p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection id="result" heading="Result">
          <p>
            <ContentNeeded value={project.caseStudy.result} />
          </p>
        </CaseSection>

        <CaseSection id="improve" heading="What I'd improve">
          <p>
            <ContentNeeded value={project.caseStudy.whatIdImprove} />
          </p>
        </CaseSection>

        {/* Screenshot gallery */}
        <section aria-labelledby="gallery" className="mt-12 border-t border-border pt-8">
          <h2 id="gallery" className="text-[var(--text-xl)] font-semibold leading-[1.3] tracking-[-0.02em]">
            Screenshot gallery
          </h2>

          {project.screenshots.length > 0 ? (
            <div
              className={`mt-6 grid gap-6 ${
                project.screenshots.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl grid-cols-1'
              }`}
            >
              {project.screenshots.map((shot, idx) => (
                <figure
                  key={shot.src}
                  className="m-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    priority={idx === 0}
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                  {shot.caption && (
                    <figcaption className="border-t border-border bg-bg px-4 py-3 font-mono text-[var(--text-sm)] text-muted">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <p className="mt-4">
              <ContentNeeded value="TODO: [add 1 to 3 real 16:10 screenshots in public/projects/]" />
            </p>
          )}
        </section>

        {/* Previous / Next project navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <Link
                href={`/work/${prevProject.slug}`}
                className="group flex flex-col rounded-[var(--radius-md)] border border-border p-4 no-underline hover:border-border-strong hover:bg-surface"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[var(--text-sm)] text-muted">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous project</span>
                </span>
                <span className="mt-1 text-[var(--text-base)] font-semibold text-fg group-hover:text-accent">
                  {prevProject.title}
                </span>
              </Link>
            )}
          </div>

          <div className="sm:text-right">
            {nextProject && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="group flex flex-col items-start rounded-[var(--radius-md)] border border-border p-4 no-underline hover:border-border-strong hover:bg-surface sm:items-end"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[var(--text-sm)] text-muted">
                  <span>Next project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-1 text-[var(--text-base)] font-semibold text-fg group-hover:text-accent">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </Container>
    </main>
  );
}
