import { useEffect } from 'react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { site, isPlaceholder } from '../data/siteConfig';
import { publishedProjects, shippedStack } from '../data/projectsData';
import { Link } from '../router';
import Val from '../components/Val';
import { Button, Container } from '../components/ui';

const Cv = () => {
  useEffect(() => {
    document.title = `CV | ${site.name}`;
  }, []);

  const profileSkills = [
    'TypeScript',
    'JavaScript',
    'Python',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'PostgreSQL',
    'MongoDB',
    'Git',
    'Docker',
    'Vercel',
  ];
  const shippedItems = shippedStack.flatMap((g) => g.items);
  const allSkills = [...new Set([...shippedItems, ...profileSkills])];

  return (
    <article className="py-12 sm:py-16 print:py-0">
      <Container className="max-w-3xl print:max-w-none print:px-0">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-muted no-underline hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="md" onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </Button>
            <Button
              href={site.cv}
              download="Nana_Kofi_Agyin_CV.pdf"
              variant="secondary"
              size="md"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </Button>
          </div>
        </div>

        <header className="border-b border-border pb-6">
          <h1>{site.name}</h1>
          <p className="mt-2 font-mono text-[14px] text-muted">
            {site.role} · {site.location}
          </p>
          <ul className="mt-4 m-0 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 text-[14px]">
            <li>
              {isPlaceholder(site.email) ? (
                <Val v={site.email} />
              ) : (
                <a href={`mailto:${site.email}`}>{site.email}</a>
              )}
            </li>
            <li>
              {isPlaceholder(site.github) ? (
                <Val v={site.github} />
              ) : (
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
            </li>
            <li>
              {isPlaceholder(site.linkedin) ? (
                <Val v={site.linkedin} />
              ) : (
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
            </li>
          </ul>
        </header>

        <section aria-labelledby="cv-summary" className="mt-8">
          <h2 id="cv-summary" className="text-[20px]">
            Summary
          </h2>
          <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.6] text-fg">
            Full-stack software engineer in {site.location}. I build web applications and backend
            APIs with TypeScript, React, Next.js, Node.js, Python, and PostgreSQL.{' '}
            <Val v={site.experience} />
          </p>
        </section>

        <section aria-labelledby="cv-projects" className="mt-8">
          <h2 id="cv-projects" className="text-[20px]">
            Selected Work
          </h2>
          <ul className="mt-4 m-0 list-none space-y-5 p-0">
            {publishedProjects.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <h3 className="text-[16px] font-semibold text-fg">{p.title}</h3>
                <p className="font-mono text-[13px] text-muted">
                  <Val v={p.role} /> · <Val v={p.timeline} />
                </p>
                <p className="mt-1 max-w-[65ch] text-[15px]">{p.summary}</p>
                <p className="mt-1 font-mono text-[13px] text-muted">
                  Stack: {p.stack.join(', ')}
                </p>
                <p className="mt-1 text-[14px]">
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    {p.live}
                  </a>
                  {p.github && (
                    <>
                      {' · '}
                      <a href={p.github} target="_blank" rel="noopener noreferrer">
                        {p.github}
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-skills" className="mt-8">
          <h2 id="cv-skills" className="text-[20px]">
            Technical stack
          </h2>
          <p className="mt-3 max-w-[65ch] text-[15px]">{allSkills.join(', ')}</p>
        </section>

        <section aria-labelledby="cv-experience" className="mt-8 break-inside-avoid">
          <h2 id="cv-experience" className="text-[20px]">
            Experience and Education
          </h2>
          <ul className="mt-4 m-0 list-none space-y-5 p-0">
            <li>
              <h3 className="text-[16px] font-semibold text-fg">
                IT Intern · Food and Drugs Authority
              </h3>
              <p className="font-mono text-[13px] text-muted">Oct 2025 to Nov 2025</p>
              <p className="mt-1 max-w-[65ch] text-[15px]">
                Mapped physical and logical network connections, handled hardware and software
                troubleshooting across directorates, and digitized paper workflows.
              </p>
            </li>
            <li>
              <h3 className="text-[16px] font-semibold text-fg">
                BSc Computer Science · University of Ghana, Legon
              </h3>
              <p className="font-mono text-[13px] text-muted">Jan 2024 to Present</p>
            </li>
            <li>
              <h3 className="text-[16px] font-semibold text-fg">
                Responsive Web Design Certification · freeCodeCamp
              </h3>
            </li>
          </ul>
        </section>
      </Container>
    </article>
  );
};

export default Cv;
