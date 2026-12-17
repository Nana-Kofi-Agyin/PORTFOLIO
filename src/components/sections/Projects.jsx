import { featuredProjects, shippedStack } from '../../data/projectsData';
import { ProjectCard, Section } from '../ui';

const Work = () => (
  <Section
    id="work"
    eyebrow="Case studies"
    title="Selected Work"
    description="Shipped projects with real screenshots, live links, and architecture notes."
  >
    {featuredProjects.length > 0 && (
      <div
        className={
          featuredProjects.length === 1
            ? 'grid max-w-3xl grid-cols-1 gap-8'
            : 'grid grid-cols-1 gap-8 md:grid-cols-2'
        }
      >
        {featuredProjects.map((p) => {
          const shot = p.screenshots[0];
          return (
            <ProjectCard
              key={p.slug}
              title={p.title}
              outcome={p.summary}
              role={p.role}
              timeline={p.timeline}
              stack={p.stack}
              image={{
                src: shot.src,
                alt: shot.alt,
                width: shot.width,
                height: shot.height,
              }}
              caseStudyTo={`/work/${p.slug}`}
              liveUrl={p.live}
              githubUrl={p.github}
            />
          );
        })}
      </div>
    )}

    <div className="mt-12 border-t border-border pt-6">
      <p className="text-[14px] leading-[1.6] text-muted">
        <span className="mr-2 font-mono font-medium text-fg">Stack:</span>
        {shippedStack.map((entry, idx) => (
          <span key={entry.group}>
            <span className="font-medium text-fg">{entry.group}:</span>{' '}
            {entry.items.join(', ')}.
            {idx < shippedStack.length - 1 ? ' ' : ''}
          </span>
        ))}
      </p>
    </div>
  </Section>
);

export default Work;
