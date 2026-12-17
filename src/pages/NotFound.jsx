import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { site } from '../data/siteConfig';
import { Link } from '../router';
import { Button, Container } from '../components/ui';

const NotFound = () => {
  useEffect(() => {
    document.title = `Page not found | ${site.name}`;
  }, []);

  return (
    <section aria-labelledby="not-found-title" className="py-20 sm:py-28">
      <Container>
        <p className="font-mono text-[14px] text-muted">404</p>
        <h1 id="not-found-title" className="mt-3">
          Page not found
        </h1>
        <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-muted">
          The link may be broken or the page may have moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Button>
          <Button to="/work" variant="secondary" size="md">
            Selected Work
          </Button>
          <Link
            to="/cv"
            className="inline-flex min-h-[44px] items-center px-2 text-[14px] font-medium text-muted no-underline hover:text-fg"
          >
            Printable CV
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default NotFound;
