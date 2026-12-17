import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';

export type ButtonVariant = 'primary' | 'secondary' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

type LinkButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 font-medium ' +
  'transition-[color,background-color,border-color,opacity,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent ' +
  'disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'rounded-[var(--radius-md)] border border-fg bg-fg text-bg no-underline hover:opacity-90',
  secondary:
    'rounded-[var(--radius-md)] border border-border-strong bg-transparent text-fg no-underline hover:border-fg hover:bg-surface',
  link:
    'rounded-[var(--radius-sm)] border-0 bg-transparent px-0 text-fg underline underline-offset-4 decoration-border-strong hover:text-accent hover:decoration-accent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-3 text-[var(--text-sm)] leading-none',
  md: 'min-h-11 px-4 text-[var(--text-sm)] leading-none',
  lg: 'min-h-12 px-6 text-[var(--text-base)] leading-none',
};

const LINK_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-11 text-[var(--text-sm)]',
  md: 'min-h-11 text-[var(--text-sm)]',
  lg: 'min-h-11 text-[var(--text-base)]',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const sizeClass = variant === 'link' ? LINK_SIZE_CLASSES[size] : SIZE_CLASSES[size];
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${sizeClass} ${className}`.trim();

  if (typeof props.href === 'string') {
    const {
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      href,
      external,
      rel,
      target,
      ...anchorRest
    } = props;

    const isExternal = external ?? (/^(https?:|mailto:|tel:)/.test(href) || Boolean(anchorRest.download));
    if (isExternal) {
      const resolvedTarget = target ?? (href.startsWith('http') ? '_blank' : undefined);
      const resolvedRel = resolvedTarget === '_blank' ? (rel ?? 'noopener noreferrer') : rel;
      return (
        <a href={href} target={resolvedTarget} rel={resolvedRel} className={classes} {...anchorRest}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    type = 'button',
    ...buttonRest
  } = props;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
