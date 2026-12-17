import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '../../data/siteConfig';
import { Link } from '../../router';
import { useLocation } from '../../routerHooks';
import { Container } from '../ui';

const NAV_LINKS = [
  { name: 'Work', href: '/#work', section: 'work' },
  { name: 'About', href: '/#about', section: 'about' },
  { name: 'Contact', href: '/#contact', section: 'contact' },
];

const Header = () => {
  const loc = useLocation();
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (loc.path !== '/') return undefined;

    const ids = ['work', 'about', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loc.path]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      id="top"
      className={`no-print sticky top-0 z-40 border-b bg-bg transition-colors duration-[150ms] ease-[var(--ease-standard)] ${
        scrolled || menuOpen ? 'border-border' : 'border-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          onClick={closeMenu}
          className="text-[16px] font-semibold tracking-[-0.015em] text-fg no-underline hover:text-accent"
        >
          {site.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          <ul className="m-0 flex list-none items-center gap-6 p-0 text-[14px]">
            {NAV_LINKS.map((l) => {
              const isActive = loc.path === '/' && activeSection === l.section;
              return (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`inline-flex min-h-[44px] items-center no-underline transition-colors duration-[150ms] ${
                      isActive
                        ? 'font-medium text-fg underline underline-offset-4'
                        : 'text-muted hover:text-fg'
                    }`}
                  >
                    {l.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-fg no-underline hover:text-accent"
          >
            Email me
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-fg hover:bg-surface md:hidden cursor-pointer"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-bg md:hidden"
        >
          <Container className="py-4">
            <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[16px]">
              {NAV_LINKS.map((l) => {
                const isActive = loc.path === '/' && activeSection === l.section;
                return (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-2 no-underline ${
                        isActive ? 'font-medium text-fg bg-surface' : 'text-muted hover:bg-surface hover:text-fg'
                      }`}
                    >
                      {l.name}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-2 border-t border-border pt-2">
                <a
                  href={`mailto:${site.email}`}
                  onClick={closeMenu}
                  className="flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-2 font-medium text-fg no-underline hover:bg-surface hover:text-accent"
                >
                  Email me
                </a>
              </li>
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Header;
