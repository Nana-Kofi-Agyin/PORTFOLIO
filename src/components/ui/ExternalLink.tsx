import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface ExternalLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  showIcon?: boolean;
  children: ReactNode;
}

export function ExternalLink({
  href,
  showIcon = true,
  className = '',
  children,
  ...rest
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/ext inline-flex items-center gap-1 text-fg underline underline-offset-4 decoration-border-strong hover:text-accent hover:decoration-accent ${className}`.trim()}
      {...rest}
    >
      <span>{children}</span>
      {showIcon && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-muted transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5 group-hover/ext:text-accent"
          aria-hidden="true"
        />
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
