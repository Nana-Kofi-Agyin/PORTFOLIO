import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ExternalLink } from './ExternalLink';
import { Tag } from './Tag';

export interface ProjectCardImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectCardProps {
  title: string;
  outcome: string;
  role?: string;
  timeline?: string;
  stack: readonly string[];
  /** Real screenshot only. Never pass placeholder boxes or icons. */
  image: ProjectCardImage;
  caseStudyHref?: string;
  liveUrl?: string;
  codeUrl?: string;
  headingAs?: 'h2' | 'h3';
  className?: string;
}

/** Neutral 16:10 blur placeholder matching surface token */
const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMCI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjZTVlNWUwIi8+PC9zdmc+';

const isValidUrl = (url?: string): url is string =>
  Boolean(url && !url.trim().startsWith('TODO:'));

export function ProjectCard({
  title,
  outcome,
  role,
  timeline,
  stack,
  image,
  caseStudyHref,
  liveUrl,
  codeUrl,
  headingAs = 'h3',
  className = '',
}: ProjectCardProps) {
  const Heading = headingAs;
  const visibleStack = stack.slice(0, 5);
  const hasLive = isValidUrl(liveUrl);
  const hasCode = isValidUrl(codeUrl);
  const showRole = Boolean(role && !role.trim().startsWith('TODO:'));
  const showTimeline = Boolean(timeline && !timeline.trim().startsWith('TODO:'));

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-bg transition-[border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:border-border-strong motion-reduce:hover:translate-y-0 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-bg ${className}`.trim()}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
        {caseStudyHref ? (
          <Link
            href={caseStudyHref}
            tabIndex={-1}
            aria-hidden="true"
            className="block h-full w-full"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              sizes="(max-width: 768px) 100vw, 520px"
              className="h-full w-full object-cover object-top transition-opacity duration-[var(--duration-base)] ease-[var(--ease-standard)] group-hover:opacity-95"
            />
          </Link>
        ) : (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            sizes="(max-width: 768px) 100vw, 520px"
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {(showRole || showTimeline) && (
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[var(--text-sm)] text-muted">
            {showRole && <span>{role}</span>}
            {showTimeline && <span>{timeline}</span>}
          </div>
        )}

        <Heading className="text-[var(--text-xl)] font-semibold leading-[1.3] tracking-[-0.02em] text-fg">
          {caseStudyHref ? (
            <Link href={caseStudyHref} className="no-underline hover:text-accent">
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>

        <p className="mt-2 text-[var(--text-base)] leading-[1.65] text-muted">
          {outcome}
        </p>

        {visibleStack.length > 0 && (
          <ul
            aria-label={`Stack used in ${title}`}
            className="mt-4 flex list-none flex-wrap gap-2 p-0"
          >
            {visibleStack.map((item) => (
              <li key={item}>
                <Tag tone="muted">{item}</Tag>
              </li>
            ))}
          </ul>
        )}

        {(caseStudyHref || hasLive || hasCode) && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-4 text-[var(--text-sm)] font-medium">
            {caseStudyHref && (
              <Link
                href={caseStudyHref}
                className="group/link inline-flex min-h-11 items-center gap-1.5 text-fg no-underline hover:text-accent"
              >
                <span>Case study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}

            {hasLive && (
              <ExternalLink
                href={liveUrl}
                className="min-h-11 no-underline text-muted hover:text-fg"
              >
                Live
              </ExternalLink>
            )}

            {hasCode && (
              <ExternalLink
                href={codeUrl}
                className="min-h-11 no-underline text-muted hover:text-fg"
              >
                Code
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
