'use client';

import { Printer } from 'lucide-react';
import { Button } from './Button';

export interface PrintButtonProps {
  label?: string;
}

export function PrintButton({ label = 'Print / Save as PDF' }: PrintButtonProps) {
  return (
    <Button type="button" variant="primary" size="md" onClick={() => window.print()}>
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
