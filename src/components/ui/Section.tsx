import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Container } from './Container';

export interface SectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** Small monospace label rendered above the heading */
  eyebrow?: string;
  /** Section heading text */
  title?: string;
  /** Heading level to preserve semantic document outline */
  headingAs?: 'h1' | 'h2' | 'h3';
  /** Optional concise lead copy under the heading */
  description?: string;
  /** Render a thin 1px top divider between sections */
  divider?: boolean;
  /** Vertical spacing density on the 8px grid */
  spacing?: 'compact' | 'default' | 'spacious';
  /** Wrap children in the standard 1100px Container (default: true) */
  contained?: boolean;
  children: ReactNode;
}

const SPACING_CLASSES: Record<NonNullable<SectionProps['spacing']>, string> = {
  compact: 'py-12 sm:py-16',
  default: 'py-16 sm:py-24',
  spacious: 'py-24 sm:py-32',
};

/**
 * Semantic section primitive with generous whitespace, optional 1px hairline
 * divider, and accessible heading linkage via aria-labelledby.
 */
export function Section({
  id,
  eyebrow,
  title,
  headingAs = 'h2',
  description,
  divider = true,
  spacing = 'default',
  contained = true,
  className = '',
  children,
  ...rest
}: SectionProps) {
  const Heading = headingAs;
  const headingId = id && title ? `${id}-heading` : undefined;

  const content = (
    <>
      {(eyebrow || title || description) && (
        <header className="mb-8 sm:mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 font-mono text-[14px] leading-5 tracking-[0.04em] text-muted">
              {eyebrow}
            </p>
          )}
          {title && (
            <Heading id={headingId} className="text-fg">
              {title}
            </Heading>
          )}
          {description && (
            <p className="mt-4 text-[16px] leading-[1.6] text-muted">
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
      className={`${divider ? 'border-t border-border' : ''} ${SPACING_CLASSES[spacing]} ${className}`.trim()}
      {...rest}
    >
      {contained ? <Container>{content}</Container> : content}
    </section>
  );
}
