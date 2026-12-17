import Image from 'next/image';
import { Mail } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { siteContent } from '@/content';
import { Button, Container } from '@/components/ui';

/** Flip to true after placing a real portrait at public/portrait.jpg */
const SHOW_PORTRAIT = false;
const PORTRAIT_SRC = '/portrait.jpg';

const isTodo = (value: string): boolean => value.startsWith('TODO:');

function LinkedInIcon() {
  return (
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
}

export function Hero() {
  const { hero, contact, buttons, cvPath } = siteContent;
  const emailHref = isTodo(contact.email) ? '/#contact' : `mailto:${contact.email}`;
  const emailLabel = isTodo(contact.email)
    ? 'Contact via email'
    : `Email ${contact.email}`;

  return (
    <section aria-labelledby="hero-heading" className="pt-16 pb-12 md:pt-24 md:pb-16">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-start sm:gap-12">
          <div className="max-w-2xl text-left">
            <h1 id="hero-heading">{hero.name}</h1>

            <p className="mt-3 text-[var(--text-xl)] font-medium leading-[1.35] tracking-[-0.02em] text-muted">
              {hero.roleLine}
            </p>

            <p className="mt-6 max-w-[58ch] text-[var(--text-lg)] leading-[1.65] text-fg">
              {hero.subline}
            </p>

            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[var(--text-sm)] leading-5 text-muted">
              <span>{hero.location}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
                />
                <span>{hero.availabilityLine}</span>
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button href="/#work" variant="primary" size="lg">
                {buttons.viewWork}
              </Button>

              <Button
                href={cvPath}
                download="Nana_Kofi_Agyin_CV.pdf"
                variant="link"
                size="lg"
              >
                {buttons.downloadCv}
              </Button>
            </div>

            <ul
              aria-label="Social and contact links"
              className="mt-6 m-0 flex list-none items-center gap-2 p-0"
            >
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-muted no-underline hover:bg-surface hover:text-fg"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width={18}
                    height={18}
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={siGithub.path} />
                  </svg>
                </a>
              </li>

              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-muted no-underline hover:bg-surface hover:text-fg"
                >
                  <LinkedInIcon />
                </a>
              </li>

              <li>
                <a
                  href={emailHref}
                  aria-label={emailLabel}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-muted no-underline hover:bg-surface hover:text-fg"
                >
                  <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {SHOW_PORTRAIT && (
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface sm:h-32 sm:w-32">
              <Image
                src={PORTRAIT_SRC}
                alt={`Portrait of ${hero.name}`}
                width={128}
                height={128}
                priority
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
