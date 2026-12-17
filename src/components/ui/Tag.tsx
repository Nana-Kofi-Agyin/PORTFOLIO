import type { HTMLAttributes, ReactNode } from 'react';

export type TagTone = 'neutral' | 'muted' | 'accent';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone;
  mono?: boolean;
  children: ReactNode;
}

const TONE_CLASSES: Record<TagTone, string> = {
  neutral: 'border-border bg-surface text-fg',
  muted: 'border-border bg-transparent text-muted',
  accent: 'border-accent/30 bg-accent-subtle text-accent',
};

/**
 * Compact 1px-bordered label for technologies, roles, and metadata.
 */
export function Tag({
  tone = 'neutral',
  mono = true,
  className = '',
  children,
  ...rest
}: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-1 text-[13px] leading-none ${
        mono ? 'font-mono tracking-[0.01em]' : 'font-sans'
      } ${TONE_CLASSES[tone]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </span>
  );
}
