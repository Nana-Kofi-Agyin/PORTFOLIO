import { Container } from '@/components/ui';

export default function Loading() {
  return (
    <main id="main" aria-busy="true" aria-label="Loading page" className="py-16 md:py-24">
      <Container>
        <div className="max-w-2xl space-y-4">
          <div className="h-12 w-72 rounded-[var(--radius-md)] bg-surface animate-pulse motion-reduce:animate-none" />
          <div className="h-6 w-96 max-w-full rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
          <div className="h-20 w-full rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
        </div>
      </Container>
    </main>
  );
}
