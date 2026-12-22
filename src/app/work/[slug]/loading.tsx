import { Container } from '@/components/ui';

export default function CaseStudyLoading() {
  return (
    <main id="main" aria-busy="true" aria-label="Loading case study" className="py-12 md:py-16">
      <Container>
        <div className="mb-8 h-5 w-56 rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />

        <div className="max-w-3xl space-y-4">
          <div className="h-12 w-3/4 rounded-[var(--radius-md)] bg-surface animate-pulse motion-reduce:animate-none" />
          <div className="h-6 w-full rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
        </div>

        <div className="mt-8 max-w-3xl space-y-3 border-y border-border py-4">
          <div className="h-5 w-2/3 rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
          <div className="h-5 w-1/2 rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
          <div className="h-5 w-3/4 rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
        </div>

        <div className="mt-12 max-w-3xl space-y-6">
          <div className="aspect-[16/10] w-full rounded-[var(--radius-lg)] border border-border bg-surface animate-pulse motion-reduce:animate-none" />
        </div>
      </Container>
    </main>
  );
}
