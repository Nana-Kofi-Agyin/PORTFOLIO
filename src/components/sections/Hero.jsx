import { Mail } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { site } from '../../data/siteConfig';
import { BrandIcon, Button, Container } from '../ui';

// Set to false to hide the photo without changing the layout.
const SHOW_PHOTO = true;

// Automatically loads src/assets/headshot.jpg when present.
const headshotFiles = import.meta.glob('../../assets/headshot.jpg', {
  eager: true,
  import: 'default',
});
const headshot = SHOW_PHOTO ? Object.values(headshotFiles)[0] || null : null;

const LinkedInMark = () => (
  <svg
    viewBox="0 0 24 24"
    width={18}
    height={18}
    fill="currentColor"
    aria-hidden="true"
    className="shrink-0"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const Hero = () => (
  <section aria-labelledby="hero-title" className="py-16 sm:py-24">
    <Container>
      <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-start sm:gap-12">
        <div className="max-w-[42rem] text-left">
          <h1 id="hero-title">
            <span className="block">{site.name}</span>
            <span className="block text-muted">{site.role}</span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.6] text-fg sm:text-[20px]">
            I build web applications and backend APIs with TypeScript, React, Next.js, Node.js,
            Python, and PostgreSQL, and I am open to remote engineering roles.
          </p>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[14px] leading-5 text-muted">
            <span>Accra, Ghana</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
              />
              <span>Available for remote roles from {site.availabilityUpdated}</span>
            </span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button to="/#work" variant="primary" size="lg">
              View work
            </Button>

            <a
              href={site.cv}
              download="Nana_Kofi_Agyin_CV.pdf"
              className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-fg underline underline-offset-4 hover:text-accent"
            >
              Download CV
            </a>
          </div>

          <ul
            aria-label="Social and contact links"
            className="mt-6 m-0 flex list-none items-center gap-2 p-0"
          >
            {site.github && (
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-muted no-underline hover:bg-surface hover:text-fg"
                >
                  <BrandIcon icon={siGithub} size={18} />
                </a>
              </li>
            )}
            {site.linkedin && (
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-muted no-underline hover:bg-surface hover:text-fg"
                >
                  <LinkedInMark />
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  aria-label={`Email ${site.email}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-muted no-underline hover:bg-surface hover:text-fg"
                >
                  <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        </div>

        {headshot && (
          <div className="shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
            <img
              src={headshot}
              alt={`Portrait of ${site.name}`}
              width="128"
              height="160"
              fetchPriority="high"
              decoding="async"
              className="h-32 w-28 object-cover object-top sm:h-40 sm:w-32"
            />
          </div>
        )}
      </div>
    </Container>
  </section>
);

export default Hero;
