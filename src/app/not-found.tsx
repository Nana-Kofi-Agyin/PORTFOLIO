import type { Metadata } from 'next';
import { siteContent } from '@/content';
import { Button, Container } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  const { notFound } = siteContent;

  return (
    <main id="main" className="py-[var(--section-py-mobile)] md:py-[var(--section-py-desktop)]">
      <Container>
        <p className="font-mono text-[var(--text-sm)] text-muted">{notFound.kicker}</p>
        <h1 className="mt-3">{notFound.heading}</h1>
        <p className="mt-4 max-w-[52ch] text-[var(--text-base)] leading-[1.65] text-muted">
          {notFound.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/" variant="primary" size="md">
            {notFound.primaryCta}
          </Button>
          <Button href="/#work" variant="secondary" size="md">
            {notFound.secondaryCta}
          </Button>
        </div>
      </Container>
    </main>
  );
}
