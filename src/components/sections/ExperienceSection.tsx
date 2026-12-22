import { siteContent } from '@/content';
import { Section } from '@/components/ui';

export function ExperienceSection() {
  const fda = siteContent.experience[0];
  const education = siteContent.education[0];

  return (
    <Section
      id="experience"
      kicker="Background"
      heading="Experience and Education"
    >
      <ol className="m-0 max-w-3xl list-none space-y-10 border-l border-border pl-6">
        {fda && (
          <li>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-[var(--text-xl)] font-semibold leading-[1.3] tracking-[-0.02em] text-fg">
                {fda.role}
              </h3>
              <span className="font-mono text-[var(--text-sm)] text-muted">
                {fda.dates}
              </span>
            </div>
            <p className="mt-1 text-[var(--text-sm)] text-muted">
              {fda.organization}, {fda.location}
            </p>
            <ul className="mt-4 m-0 space-y-2 pl-5 text-[var(--text-base)] leading-[1.65] text-fg">
              {fda.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        )}

        {education && (
          <li className="border-t border-border pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-[var(--text-xl)] font-semibold leading-[1.3] tracking-[-0.02em] text-fg">
                {education.degree}
              </h3>
              <span className="font-mono text-[var(--text-sm)] text-muted">
                {education.dates}
              </span>
            </div>
            <p className="mt-1 text-[var(--text-sm)] text-muted">
              {education.institution}, {education.location}
            </p>
          </li>
        )}
      </ol>
    </Section>
  );
}
