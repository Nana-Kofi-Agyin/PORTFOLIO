import { Mail } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { siteContent } from '@/content';
import { Container, isTodoValue } from '@/components/ui';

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

export function SiteFooter() {
  const { contact, footer } = siteContent;
  const emailHref = isTodoValue(contact.email) ? '/#contact' : `mailto:${contact.email}`;
  const emailLabel = isTodoValue(contact.email)
    ? 'Contact via email'
    : `Email ${contact.email}`;

  return (
    <footer className="no-print border-t border-border bg-bg">
      <Container className="flex flex-col justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="font-mono text-[var(--text-sm)] text-muted">
          &copy; 2026 {footer.copyrightName}
        </p>

        <ul
          aria-label="Footer links"
          className="m-0 flex list-none items-center gap-2 p-0"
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
      </Container>
    </footer>
  );
}
