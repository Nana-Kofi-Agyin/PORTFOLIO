import { siteContent } from '@/content';
import { Section } from '@/components/ui';

export function StackSection() {
  return (
    <Section id="stack" kicker="Technologies" heading="Stack">
      <dl className="m-0 max-w-3xl border-b border-border">
        {siteContent.stack.map((row) => (
          <div
            key={row.group}
            className="grid gap-1 border-t border-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
          >
            <dt className="font-mono text-[var(--text-sm)] text-muted">{row.group}</dt>
            <dd className="m-0 text-[var(--text-base)] leading-[1.65] text-fg">
              {row.items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
