import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';
import { Link } from '../../router';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost';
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
    to?: undefined;
  };

type ExternalLinkButtonProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

type InternalLinkButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    to: string;
    href?: undefined;
  };

export type ButtonProps =
  | NativeButtonProps
  | ExternalLinkButtonProps
  | InternalLinkButtonProps;

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-medium no-underline ' +
  'transition-[color,background-color,border-color,opacity] duration-[150ms] ease-[var(--ease-standard)] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent ' +
  'disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-fg bg-fg text-bg hover:opacity-90 hover:text-bg',
  accent:
    'border border-accent bg-accent text-on-accent hover:border-accent-hover hover:bg-accent-hover hover:text-on-accent',
  secondary:
    'border border-border-strong bg-transparent text-fg hover:border-fg hover:bg-surface hover:text-fg',
  ghost:
    'border border-transparent bg-transparent text-fg hover:bg-surface hover:text-fg',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-[14px] leading-none',
  md: 'h-10 px-4 text-[14px] leading-none',
  lg: 'h-12 px-6 text-[16px] leading-none',
};

/**
 * Understated action primitive supporting <button>, internal router <Link>,
 * and external <a> elements with WCAG AA contrast and subtle 150ms transitions.
 */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ('to' in props && props.to !== undefined) {
    const {
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      to,
      ...linkRest
    } = props;
    return (
      <Link to={to} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      href,
      target,
      rel,
      ...anchorRest
    } = props;
    const safeRel =
      target === '_blank'
        ? rel ?? 'noopener noreferrer'
        : rel;
    return (
      <a href={href} target={target} rel={safeRel} className={classes} {...anchorRest}>
        {children}
      </a>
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
