import { site } from '../../data/siteConfig';
import { publishedProjects } from '../../data/projectsData';
import { Link } from '../../router';
import { Section } from '../ui';

const EXPERIENCE = [
  {
    role: 'IT Intern',
    org: 'Food and Drugs Authority',
    dates: 'Oct 2025 to Nov 2025',
    summary:
      'Mapped physical and logical network connections, handled hardware and software troubleshooting across directorates, and digitized paper workflows.',
  },
  {
    role: 'Frontend Developer and Sprint Coordinator',
    org: 'Sanich Farms',
    dates: 'May 2025 to Aug 2025',
    summary:
      'Built the React storefront, integrated it with the Node.js and MongoDB API, and ran sprint planning and backlog delivery.',
  },
  {
    role: 'BSc Computer Science',
    org: 'University of Ghana, Legon',
    dates: 'Jan 2024 to Present',
    summary:
      'Coursework in algorithms, data structures, databases, and systems programming.',
  },
];

const sanich = publishedProjects.find((p) => p.slug === 'sanich-farms');

const About = () => (
  <Section id="about" eyebrow="Background" title="About">
    <div className="grid gap-12 md:grid-cols-12 md:gap-12">
      <div className="space-y-4 text-[16px] leading-[1.6] text-fg md:col-span-6">
        <p>
          I am {site.name}, a full-stack software engineer in Accra, Ghana. I study Computer
          Science at the University of Ghana and work with TypeScript, React, Next.js, Node.js,
          Python, and PostgreSQL.
        </p>
        <p>
          In 2025, I built the React storefront and API integration for the{' '}
          {sanich ? (
            <Link to={`/work/${sanich.slug}`}>Sanich Farms online store</Link>
          ) : (
            'Sanich Farms online store'
          )}{' '}
          using React, Redux, Node.js, Express, and MongoDB. That same year, I completed an IT
          internship at the Food and Drugs Authority, digitizing paper workflows and troubleshooting
          systems across directorates.
        </p>
        <p>
          I am looking for remote full-stack engineering roles and open-source collaboration,
          working in GMT with international teams.
        </p>
      </div>

      <div className="md:col-span-6">
        <h3 className="font-mono text-[14px] font-normal tracking-[0.04em] text-muted">
          Experience
        </h3>

        <ol className="mt-4 m-0 list-none border-b border-border p-0">
          {EXPERIENCE.map((item) => (
            <li key={`${item.role}-${item.org}`} className="border-t border-border py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-[16px] font-semibold text-fg">{item.role}</p>
                <span className="font-mono text-[13px] text-muted">{item.dates}</span>
              </div>
              <p className="mt-0.5 text-[14px] text-muted">{item.org}</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted">{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </Section>
);

export default About;
