import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { Link } from '../../router';
import { BrandIcon } from './BrandIcon';
import { Tag } from './Tag';

export interface ProjectCardImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ProjectCardProps {
  title: string;
  /** Concise one-line outcome or description */
  outcome: string;
  role?: string;
  timeline?: string;
  stack?: string[];
  /** Required real screenshot rendered at 16:10 */
  image: ProjectCardImage;
  /** Internal route to the project case study, e.g. `/work/sanich-farms` */
  caseStudyTo?: string;
  liveUrl?: string;
  githubUrl?: string;
  headingAs?: 'h2' | 'h3';
  className?: string;
}

/**
 * Editorial, 1px-bordered project card with a 16:10 real screenshot,
 * one-line outcome, stack tags, and Case study / Live / Code links.
 */
export function ProjectCard({
  title,
  outcome,
  role,
  timeline,
  stack = [],
  image,
  caseStudyTo,
  liveUrl,
  githubUrl,
  headingAs = 'h3',
  className = '',
}: ProjectCardProps) {
  const Heading = headingAs;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-bg transition-colors duration-[200ms] ease-[var(--ease-standard)] hover:border-border-strong ${className}`.trim()}
    >
      <div className="overflow-hidden border-b border-border bg-surface">
        {caseStudyTo ? (
          <Link to={caseStudyTo} className="block no-underline focus-visible:outline-offset-[-2px]">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 768px) 100vw, 720px"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top transition-opacity duration-[200ms] ease-[var(--ease-standard)] group-hover:opacity-95"
            />
          </Link>
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {(role || timeline) && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[13px] leading-5 text-muted">
            {role && <span>{role}</span>}
            {timeline && <span>{timeline}</span>}
          </div>
        )}

        <Heading className="text-[20px] font-semibold leading-[1.35] tracking-[-0.015em] text-fg">
          {caseStudyTo ? (
            <Link
              to={caseStudyTo}
              className="no-underline hover:text-accent focus-visible:rounded-[var(--radius-sm)]"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>

        <p className="mt-2 text-[16px] leading-[1.6] text-muted">
          {outcome}
        </p>

        {stack.length > 0 && (
          <ul
            aria-label={`Technologies used in ${title}`}
            className="mt-4 flex list-none flex-wrap gap-2 p-0"
          >
            {stack.map((tech) => (
              <li key={tech}>
                <Tag tone="muted">{tech}</Tag>
              </li>
            ))}
          </ul>
        )}

        {(caseStudyTo || liveUrl || githubUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-4 text-[14px] font-medium">
            {caseStudyTo && (
              <Link
                to={caseStudyTo}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-fg no-underline hover:text-accent"
              >
                <span>Case study</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-muted no-underline hover:text-fg"
              >
                <span>Live</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only"> ({title}, opens in a new tab)</span>
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-muted no-underline hover:text-fg"
              >
                <BrandIcon icon={siGithub} size={15} />
                <span>Code</span>
                <span className="sr-only"> ({title}, opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
