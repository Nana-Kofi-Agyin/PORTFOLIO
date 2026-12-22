import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Container } from './Container';

export interface SectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** Optional small monospace label above the heading */
  kicker?: string;
  /** Section heading */
  heading?: string;
  /** Heading level to preserve semantic outline */
  headingAs?: 'h1' | 'h2' | 'h3';
  /** Optional short lead text under the heading */
  description?: string;
  /** Render a thin 1px top border between sections */
  divider?: boolean;
  /** Wrap content in the 1100px Container (default: true) */
  contained?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  kicker,
  heading,
  headingAs = 'h2',
  description,
  divider = true,
  contained = true,
  className = '',
  children,
  ...rest
}: SectionProps) {
  const Heading = headingAs;
  const headingId = id && heading ? `${id}-heading` : undefined;

  const content = (
    <>
      {(kicker || heading || description) && (
        <header className="mb-8 max-w-2xl md:mb-12">
          {kicker && (
            <p className="mb-2 font-mono text-[var(--text-sm)] leading-5 text-muted">
              {kicker}
            </p>
          )}
          {heading && <Heading id={headingId}>{heading}</Heading>}
          {description && (
            <p className="mt-4 text-[var(--text-base)] leading-[1.65] text-muted">
              {description}
            </p>
          )}
        </header>
      )}
      {children}
    </>
  );

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 ${divider ? 'border-t border-border' : ''} py-[var(--section-py-mobile)] md:py-[var(--section-py-desktop)] ${className}`.trim()}
      {...rest}
    >
      {contained ? <Container>{content}</Container> : content}
    </section>
  );
}
