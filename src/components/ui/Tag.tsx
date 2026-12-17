import type { HTMLAttributes, ReactNode } from 'react';

export type TagTone = 'neutral' | 'muted' | 'accent';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone;
  children: ReactNode;
}

const TONE_CLASSES: Record<TagTone, string> = {
  neutral: 'border-border bg-surface text-fg',
  muted: 'border-border bg-transparent text-muted',
  accent: 'border-accent/30 bg-accent-subtle text-accent',
};

export function Tag({
  tone = 'neutral',
  className = '',
  children,
  ...rest
}: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-1 font-mono text-[var(--text-sm)] leading-none ${TONE_CLASSES[tone]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </span>
  );
}
