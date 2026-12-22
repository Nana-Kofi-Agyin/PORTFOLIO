import { siteContent } from '@/content';
import { Section } from '@/components/ui';

const FACTS = [
  { label: 'Location', value: 'Accra, Ghana' },
  { label: 'Studying', value: 'BSc Computer Science, University of Ghana' },
  { label: 'Certified', value: 'AWS Cloud Practitioner' },
  { label: 'Focus', value: 'Full-stack TypeScript' },
] as const;

export function AboutSection() {
  const { about } = siteContent;

  return (
    <Section id="about" kicker={about.kicker} heading={about.heading}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <p className="max-w-[62ch] text-[var(--text-base)] leading-[1.65] text-fg">
            {about.text}
          </p>
        </div>

        <div className="md:col-span-5">
          <dl className="m-0 border-b border-border">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-1 gap-1 border-t border-border py-3 sm:grid-cols-[7rem_1fr] sm:gap-4"
              >
                <dt className="font-mono text-[var(--text-sm)] text-muted">{fact.label}</dt>
                <dd className="m-0 min-w-0 text-[var(--text-sm)] leading-[1.5] text-fg">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
