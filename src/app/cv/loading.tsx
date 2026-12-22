import { Container } from '@/components/ui';

export default function CvLoading() {
  return (
    <main id="main" aria-busy="true" aria-label="Loading CV" className="py-10 md:py-14">
      <Container className="max-w-3xl space-y-6">
        <div className="h-10 w-64 rounded-[var(--radius-md)] bg-surface animate-pulse motion-reduce:animate-none" />
        <div className="space-y-3 border-t border-border pt-6">
          <div className="h-4 w-full rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
          <div className="h-4 w-5/6 rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
          <div className="h-4 w-2/3 rounded-[var(--radius-sm)] bg-surface animate-pulse motion-reduce:animate-none" />
        </div>
      </Container>
    </main>
  );
}
