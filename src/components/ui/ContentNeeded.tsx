export interface ContentNeededProps {
  value: string;
  className?: string;
}

export const isTodoValue = (value: string | undefined | null): boolean =>
  typeof value === 'string' && value.trim().startsWith('TODO:');

/**
 * Renders real copy as-is. When `value` starts with `TODO:`, renders a subtle,
 * clearly visible "Content needed" marker in development only.
 */
export function ContentNeeded({ value, className = '' }: ContentNeededProps) {
  if (!isTodoValue(value)) {
    return <span className={className}>{value}</span>;
  }

  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  const note = value.replace(/^TODO:\s*/i, '').trim();

  return (
    <span
      className={`inline-flex flex-wrap items-baseline gap-2 rounded-[var(--radius-sm)] border border-border-strong bg-surface px-2 py-0.5 text-[var(--text-sm)] text-fg ${className}`.trim()}
    >
      <span className="font-mono text-[12px] font-medium text-accent">Content needed</span>
      <span className="text-muted">{note}</span>
    </span>
  );
}
