import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import { projects, siteContent } from '@/content';
import {
  Button,
  Container,
  ContentNeeded,
  isTodoValue,
} from '@/components/ui';
import { PrintButton } from '@/components/ui/PrintButton';

export const metadata: Metadata = {
  title: 'CV',
  description:
    'Printable CV for Nana Kofi Agyin, Full-Stack Developer based in Accra, Ghana.',
  alternates: { canonical: '/cv' },
};

export default function CvPage() {
  const { hero, about, education, stack, experience, certifications, contact, buttons, cvPath, siteUrl } =
    siteContent;
  const fda = experience[0];
  const hasRealEmail = !isTodoValue(contact.email);

  return (
    <main id="main" className="animate-enter py-10 md:py-14 print:animate-none print:py-0">
      <Container className="max-w-3xl print:max-w-none print:px-0">
        {/* Screen-only actions */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-1.5 text-[var(--text-sm)] text-muted no-underline hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{buttons.backHome}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <PrintButton label={buttons.printCv} />
            <Button
              href={cvPath}
              download="Nana_Kofi_Agyin_CV.pdf"
              variant="secondary"
              size="md"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{buttons.downloadCv}</span>
            </Button>
          </div>
        </div>

        {/* Printable single-page A4 sheet */}
        <article className="cv-sheet">
          <header className="border-b border-border pb-4 print:pb-2.5">
            <h1 className="text-[var(--text-2xl)] font-semibold leading-[1.15] tracking-[-0.02em] print:text-[18pt]">
              {hero.name}
            </h1>
            <p className="mt-1 text-[var(--text-base)] text-muted print:text-[9.5pt]">
              {hero.roleLine}
            </p>
            <ul className="mt-3 m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 font-mono text-[13px] text-muted print:mt-1.5 print:text-[8.5pt]">
              <li>{hero.location}</li>
              <li>
                {hasRealEmail ? (
                  <a href={`mailto:${contact.email}`} className="text-fg no-underline hover:text-accent">
                    {contact.email}
                  </a>
                ) : (
                  <ContentNeeded value={contact.email} />
                )}
              </li>
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg no-underline hover:text-accent"
                >
                  github.com/Nana-Kofi-Agyin
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg no-underline hover:text-accent"
                >
                  linkedin.com/in/nana-kofi-agyin
                </a>
              </li>
              <li>
                <a
                  href={siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg no-underline hover:text-accent"
                >
                  {siteUrl.replace(/^https?:\/\//, '')}
                </a>
              </li>
            </ul>
          </header>

          {/* Summary (matches Hero and About wording) */}
          <section aria-labelledby="cv-summary" className="mt-6 print:mt-3.5">
            <h2
              id="cv-summary"
              className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-muted print:text-[8.5pt]"
            >
              Summary
            </h2>
            <p className="mt-2 text-[var(--text-sm)] leading-[1.6] text-fg print:mt-1 print:text-[9pt] print:leading-[1.4]">
              {about.text}
            </p>
          </section>

          {/* Education */}
          <section aria-labelledby="cv-education" className="mt-6 border-t border-border pt-4 print:mt-3 print:pt-2.5">
            <h2
              id="cv-education"
              className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-muted print:text-[8.5pt]"
            >
              Education
            </h2>
            <ul className="mt-2 m-0 list-none space-y-2 p-0 print:mt-1">
              {education.map((edu) => (
                <li
                  key={edu.degree}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 break-inside-avoid"
                >
                  <p className="text-[var(--text-sm)] text-fg print:text-[9pt]">
                    <span className="font-semibold">{edu.degree}</span>, {edu.institution} ({edu.location})
                  </p>
                  <span className="font-mono text-[12px] text-muted print:text-[8.5pt]">
                    {edu.dates}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Skills */}
          <section aria-labelledby="cv-skills" className="mt-6 border-t border-border pt-4 print:mt-3 print:pt-2.5">
            <h2
              id="cv-skills"
              className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-muted print:text-[8.5pt]"
            >
              Skills
            </h2>
            <dl className="mt-2 m-0 space-y-1.5 text-[var(--text-sm)] print:mt-1 print:space-y-0.5 print:text-[9pt] print:leading-[1.35]">
              {stack.map((row) => (
                <div key={row.group} className="grid gap-1 sm:grid-cols-[10rem_1fr] print:grid-cols-[8.5rem_1fr]">
                  <dt className="font-medium text-fg">{row.group}</dt>
                  <dd className="m-0 text-muted print:text-fg">{row.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Experience */}
          {fda && (
            <section aria-labelledby="cv-experience" className="mt-6 border-t border-border pt-4 print:mt-3 print:pt-2.5">
              <h2
                id="cv-experience"
                className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-muted print:text-[8.5pt]"
              >
                Experience
              </h2>
              <div className="mt-2 break-inside-avoid print:mt-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <p className="text-[var(--text-sm)] text-fg print:text-[9pt]">
                    <span className="font-semibold">{fda.role}</span>, {fda.organization} ({fda.location})
                  </p>
                  <span className="font-mono text-[12px] text-muted print:text-[8.5pt]">
                    {fda.dates}
                  </span>
                </div>
                <ul className="mt-1.5 m-0 space-y-1 pl-4 text-[var(--text-sm)] leading-[1.5] text-fg print:mt-1 print:space-y-0.5 print:text-[8.8pt] print:leading-[1.35]">
                  {fda.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Projects */}
          <section aria-labelledby="cv-projects" className="mt-6 border-t border-border pt-4 print:mt-3 print:pt-2.5">
            <h2
              id="cv-projects"
              className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-muted print:text-[8.5pt]"
            >
              Selected Projects
            </h2>
            <ul className="mt-2 m-0 list-none space-y-3 p-0 print:mt-1 print:space-y-2">
              {projects.map((project) => {
                const showTimeline = !isTodoValue(project.timeline);
                const hasLive = Boolean(project.links.live && !isTodoValue(project.links.live));
                const hasCode = Boolean(project.links.code && !isTodoValue(project.links.code));

                return (
                  <li key={project.slug} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="text-[var(--text-sm)] font-semibold text-fg print:text-[9pt]">
                        {project.title}
                      </p>
                      {showTimeline && (
                        <span className="font-mono text-[12px] text-muted print:text-[8.5pt]">
                          {project.timeline}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[var(--text-sm)] leading-[1.5] text-fg print:text-[8.8pt] print:leading-[1.35]">
                      {project.oneLineOutcome}
                    </p>
                    <p className="mt-0.5 font-mono text-[12px] text-muted print:text-[8pt]">
                      {project.stack.join(', ')}
                      {hasLive && ` · ${project.links.live.replace(/^https?:\/\//, '')}`}
                      {hasCode && ` · ${project.links.code.replace(/^https?:\/\//, '')}`}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Certifications */}
          <section aria-labelledby="cv-certifications" className="mt-6 border-t border-border pt-4 print:mt-3 print:pt-2.5">
            <h2
              id="cv-certifications"
              className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-muted print:text-[8.5pt]"
            >
              Certifications
            </h2>
            <ul className="mt-2 m-0 list-none space-y-1.5 p-0 print:mt-1">
              {certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 break-inside-avoid"
                >
                  <p className="text-[var(--text-sm)] text-fg print:text-[9pt]">
                    <span className="font-semibold">{cert.name}</span>, {cert.issuer}
                  </p>
                  <span className="font-mono text-[12px] text-muted print:text-[8.5pt]">
                    {cert.issued} to {cert.validUntil}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </Container>
    </main>
  );
}
