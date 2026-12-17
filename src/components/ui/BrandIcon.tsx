import type { SVGProps } from 'react';
import type { SimpleIcon } from 'simple-icons';

export interface BrandIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Icon object imported from `simple-icons` (e.g. `siGithub`, `siX`) */
  icon: Pick<SimpleIcon, 'title' | 'path'>;
  size?: number;
  /** Set a readable label if the icon is standalone; omit when accompanied by visible text */
  label?: string;
}

/**
 * Renders an official brand mark from `simple-icons` using `currentColor`.
 * Never use the legacy Twitter bird — pass `siX` only when linking to an X account.
 */
export function BrandIcon({
  icon,
  size = 18,
  label,
  className = '',
  ...rest
}: BrandIconProps) {
  const isDecorative = !label;

  return (
    <svg
      role={isDecorative ? undefined : 'img'}
      aria-hidden={isDecorative ? true : undefined}
      aria-label={label}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={`shrink-0 ${className}`.trim()}
      {...rest}
    >
      {label && <title>{label}</title>}
      <path d={icon.path} />
    </svg>
  );
}
