import type { Metadata } from 'next';
import {
  Button,
  ExternalLink,
  ProjectCard,
  Section,
  Tag,
  ThemeToggle,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Styleguide',
  description: 'Design tokens and reusable UI components in light and dark mode.',
  robots: { index: false, follow: false },
};

const SWATCHES = [
  { name: 'Background', token: '--bg', className: 'bg-bg' },
  { name: 'Foreground', token: '--fg', className: 'bg-fg' },
  { name: 'Gray 1 (Surface)', token: '--gray-1', className: 'bg-gray-1' },
  { name: 'Gray 2 (Border)', token: '--gray-2', className: 'bg-gray-2' },
  { name: 'Gray 3 (Strong border)', token: '--gray-3', className: 'bg-gray-3' },
  { name: 'Gray 4 (Subtle ink)', token: '--gray-4', className: 'bg-gray-4' },
  { name: 'Gray 5 (Muted ink)', token: '--gray-5', className: 'bg-gray-5' },
  { name: 'Accent (Spruce)', token: '--accent', className: 'bg-accent' },
  { name: 'Accent Subtle', token: '--accent-subtle', className: 'bg-accent-subtle' },
];

const TYPE_SCALE = [
  { label: '56px / 3.5rem', role: 'Display H1', className: 'text-[var(--text-3xl)] font-semibold leading-[1.08] tracking-[-0.02em]', sample: 'Nana Kofi Agyin' },
  { label: '36px / 2.25rem', role: 'Section H2', className: 'text-[var(--text-2xl)] font-semibold leading-[1.18] tracking-[-0.02em]', sample: 'Selected work' },
  { label: '24px / 1.5rem', role: 'Card H3', className: 'text-[var(--text-xl)] font-semibold leading-[1.3] tracking-[-0.02em]', sample: 'Sanich Farms online store' },
  { label: '18px / 1.125rem', role: 'Lead body', className: 'text-[var(--text-lg)] leading-[1.6]', sample: 'Full-stack developer based in Accra, Ghana.' },
  { label: '16px / 1rem', role: 'Body (1.65 leading)', className: 'text-[var(--text-base)] leading-[1.65] text-muted', sample: 'Plain, specific body copy set at 16px with 1.65 line height for comfortable scanning.' },
  { label: '14px / 0.875rem', role: 'Mono label', className: 'font-mono text-[var(--text-sm)] leading-[1.5] text-muted', sample: 'ACCRA, GHANA · TYPESCRIPT · POSTGRESQL' },
];

function ThemePreviewPanel({ mode }: { mode: 'light' | 'dark' }) {
  return (
    <div
      data-theme={mode}
      className="rounded-[var(--radius-lg)] border border-border bg-bg p-6 text-fg"
    >
      <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
        <span className="font-mono text-[var(--text-sm)] text-muted">
          {mode === 'light' ? 'Light mode (#FAFAF9)' : 'Dark mode (#0B0B0C)'}
        </span>
        <Tag tone="accent">WCAG AA</Tag>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-3">
        {SWATCHES.map((swatch) => (
          <div key={swatch.token} className="space-y-1.5">
            <div
              className={`h-10 w-full rounded-[var(--radius-sm)] border border-border ${swatch.className}`}
            />
            <p className="text-[12px] font-medium leading-tight text-fg">{swatch.name}</p>
            <p className="font-mono text-[11px] leading-tight text-muted">{swatch.token}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-6">
        <Button variant="primary" size="sm">
          Primary
        </Button>
        <Button variant="secondary" size="sm">
          Secondary
        </Button>
        <Button href="/styleguide" variant="link" size="sm">
          Link button
        </Button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Tag tone="neutral">TypeScript</Tag>
        <Tag tone="muted">PostgreSQL</Tag>
        <Tag tone="accent">AWS Certified</Tag>
      </div>
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main id="main" className="min-h-screen bg-bg text-fg">
      <Section
        id="palette"
        divider={false}
        kicker="01 / Color tokens"
        heading="Design System Styleguide"
        headingAs="h1"
        description="Warm near-white (#FAFAF9), near-black (#0B0B0C), a 5-step neutral gray ramp, and one muted spruce-green accent (#1F5E4B light, #4E9F85 dark). Both panels below render simultaneously, and the header toggle switches the whole page."
      >
          <div className="grid gap-6 lg:grid-cols-2">
            <ThemePreviewPanel mode="light" />
            <ThemePreviewPanel mode="dark" />
          </div>
        </Section>

        <Section
          id="typography"
          kicker="02 / Typography"
          heading="Geist and Geist Mono"
          description="600 heading weight, -0.02em tracking, 1.65 body line height. Scale: 14, 16, 18, 24, 36, 56px."
        >
          <div className="divide-y divide-border border-y border-border">
            {TYPE_SCALE.map((row) => (
              <div
                key={row.label}
                className="grid gap-2 py-6 md:grid-cols-[12rem_1fr] md:items-baseline md:gap-8"
              >
                <div className="font-mono text-[var(--text-sm)] text-muted">
                  <p className="text-fg">{row.label}</p>
                  <p>{row.role}</p>
                </div>
                <p className={row.className}>{row.sample}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="buttons-links"
          kicker="03 / Interactive primitives"
          heading="Button, Tag, ExternalLink, ThemeToggle"
          description="1px borders, 8px max radius, 150ms opacity and translate hover transitions, visible accent focus rings."
        >
          <div className="space-y-8">
            <div className="rounded-[var(--radius-lg)] border border-border p-6">
              <p className="mb-4 font-mono text-[var(--text-sm)] text-muted">Button variants</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg">
                  Primary large
                </Button>
                <Button variant="primary" size="md">
                  Primary medium
                </Button>
                <Button variant="secondary" size="md">
                  Secondary
                </Button>
                <Button href="/styleguide#palette" variant="link" size="md">
                  Link variant
                </Button>
                <Button variant="primary" size="md" disabled>
                  Disabled
                </Button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-[var(--radius-lg)] border border-border p-6">
                <p className="mb-4 font-mono text-[var(--text-sm)] text-muted">Tag tones</p>
                <div className="flex flex-wrap gap-2">
                  <Tag tone="neutral">Neutral</Tag>
                  <Tag tone="muted">Muted</Tag>
                  <Tag tone="accent">Accent</Tag>
                </div>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-border p-6">
                <p className="mb-4 font-mono text-[var(--text-sm)] text-muted">ExternalLink</p>
                <div className="flex flex-col items-start gap-2 text-[var(--text-sm)]">
                  <ExternalLink href="https://github.com/Nana-Kofi-Agyin">
                    github.com/Nana-Kofi-Agyin
                  </ExternalLink>
                  <ExternalLink href="https://linkedin.com/in/nana-kofi-agyin">
                    linkedin.com/in/nana-kofi-agyin
                  </ExternalLink>
                </div>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-border p-6">
                <p className="mb-4 font-mono text-[var(--text-sm)] text-muted">ThemeToggle</p>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="project-card"
          kicker="04 / Content card"
          heading="ProjectCard"
          description="Real 16:10 screenshot via next/image, 1px border, stack tags, and clear links. No placeholder boxes or icon thumbnails."
        >
          <div className="max-w-xl">
            <ProjectCard
              title="Sanich Farms online store"
              outcome="Full-stack e-commerce storefront with online payments and an admin dashboard."
              role="Frontend Developer"
              timeline="May to Aug 2025"
              stack={['React', 'Node.js', 'Express', 'MongoDB']}
              image={{
                src: '/projects/sanich-home.jpg',
                alt: 'Home page of the Sanich Farms online store',
                width: 1600,
                height: 803,
              }}
              caseStudyHref="/styleguide#project-card"
              liveUrl="https://sanich-farms.vercel.app/"
            />
          </div>
        </Section>
    </main>
  );
}
