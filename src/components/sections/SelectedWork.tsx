import Link from 'next/link';
import { isPublishedProject, projects } from '@/content';
import { ProjectCard, Section } from '@/components/ui';

export function SelectedWork() {
  const visible = projects.filter(isPublishedProject);
  const hidden = projects.filter((p) => !isPublishedProject(p));

  return (
    <Section
      id="work"
      kicker="Case studies"
      heading="Selected work"
      description="Case studies covering architecture, technical trade-offs, and source code."
    >
      {visible.length > 0 && (
        <div
          className={`grid gap-8 ${
            visible.length === 1 ? 'max-w-2xl grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visible.map((project) => {
            const lead = project.screenshots[0];
            return (
              <ProjectCard
                key={project.slug}
                title={project.title}
                outcome={project.oneLineOutcome}
                role={project.role}
                timeline={project.timeline}
                stack={project.stack}
                image={{
                  src: lead.src,
                  alt: lead.alt,
                  width: lead.width,
                  height: lead.height,
                }}
                caseStudyHref={`/work/${project.slug}`}
                liveUrl={project.links.live}
                codeUrl={project.links.code}
              />
            );
          })}
        </div>
      )}

      {process.env.NODE_ENV !== 'production' && hidden.length > 0 && (
        <aside className="mt-8 rounded-[var(--radius-lg)] border border-border bg-surface p-6">
          <p className="font-mono text-[var(--text-sm)] font-medium text-accent">
            Content needed (dev only): {hidden.length} project{hidden.length === 1 ? '' : 's'} hidden until real screenshots and live links are added
          </p>
          <ul className="mt-3 m-0 list-none space-y-2 p-0 text-[var(--text-sm)] text-muted">
            {hidden.map((project) => (
              <li key={project.slug} className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2">
                <span className="font-medium text-fg">{project.title}</span>
                <Link
                  href={`/work/${project.slug}`}
                  className="font-mono text-[var(--text-sm)] text-accent underline underline-offset-4"
                >
                  Preview draft /work/{project.slug}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </Section>
  );
}
