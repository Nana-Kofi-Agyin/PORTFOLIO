import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { publishedProjects, hiddenProjects } from '../data/projectsData';
import { Link } from '../router';
import { Container, ProjectCard } from '../components/ui';

const AllProjects = () => {
  useEffect(() => {
    document.title = 'All work | Nana Kofi Agyin';
  }, []);

  return (
    <Container className="py-12 sm:py-20">
      <p>
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-muted no-underline hover:text-fg"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </p>

      <h1 className="mt-6">Selected Work</h1>
      <p className="mt-3 max-w-2xl text-[16px] text-muted">
        Published projects with real screenshots and live links.
      </p>

      <div
        className={`mt-10 grid gap-8 ${
          publishedProjects.length === 1 ? 'max-w-3xl grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {publishedProjects.map((p) => {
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
              headingAs="h2"
            />
          );
        })}
      </div>

      {import.meta.env.DEV && hiddenProjects.length > 0 && (
        <aside className="mt-16 max-w-3xl rounded-[var(--radius-lg)] border border-border bg-surface p-6">
          <h2 className="text-[18px]">Hidden from production ({hiddenProjects.length})</h2>
          <p className="mt-2 text-[14px] text-muted">
            Visible in development only. Add a real screenshot and live link in{' '}
            <code>src/data/projectsData.js</code> to publish.
          </p>
          <ul className="mt-4 m-0 list-none space-y-3 p-0 text-[14px]">
            {hiddenProjects.map((p) => (
              <li key={p.slug} className="border-t border-border pt-3">
                <span className="font-medium text-fg">{p.title}</span>
                <span className="block font-mono text-[12px] text-muted">
                  {p.todo.join(' · ')}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </Container>
  );
};

export default AllProjects;
