'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { siteContent } from '@/content';
import { Container, ThemeToggle } from '@/components/ui';

const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'CV', href: '/cv' },
  { label: 'Contact', href: '/#contact' },
] as const;

const isTodo = (value: string): boolean => value.startsWith('TODO:');

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLElement>(null);

  const emailHref = isTodo(siteContent.contact.email)
    ? '/#contact'
    : `mailto:${siteContent.contact.email}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const panel = menuPanelRef.current;
    const toggleBtn = menuButtonRef.current;

    const getFocusable = (): HTMLElement[] => {
      const nodes: HTMLElement[] = [];
      if (toggleBtn) nodes.push(toggleBtn);
      if (panel) {
        const inside = panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        nodes.push(...Array.from(inside));
      }
      return nodes;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        toggleBtn?.focus();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`no-print sticky top-0 z-40 border-b bg-bg transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] ${
        scrolled || menuOpen ? 'border-border' : 'border-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="inline-flex min-h-11 items-center text-[var(--text-base)] font-semibold tracking-[-0.02em] text-fg no-underline hover:text-accent"
        >
          {siteContent.hero.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <ul className="m-0 flex list-none items-center gap-6 p-0 text-[var(--text-sm)]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-muted no-underline hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              href={emailHref}
              className="inline-flex min-h-11 items-center text-[var(--text-sm)] font-medium text-fg no-underline hover:text-accent"
            >
              {siteContent.buttons.emailMe}
            </a>
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-fg hover:bg-surface cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Accessible mobile menu */}
      {menuOpen && (
        <nav
          ref={menuPanelRef}
          id="mobile-menu"
          aria-label="Mobile"
          className="animate-enter border-t border-border bg-bg md:hidden"
        >
          <Container className="py-4">
            <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[var(--text-base)]">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-11 items-center rounded-[var(--radius-sm)] px-2 text-muted no-underline hover:bg-surface hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 border-t border-border pt-2">
                <a
                  href={emailHref}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center rounded-[var(--radius-sm)] px-2 font-medium text-fg no-underline hover:bg-surface hover:text-accent"
                >
                  {siteContent.buttons.emailMe}
                </a>
              </li>
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
