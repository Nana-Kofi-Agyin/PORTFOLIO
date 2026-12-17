import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

type ContainerElement = 'div' | 'main' | 'section' | 'header' | 'footer' | 'nav' | 'article';

export type ContainerProps<T extends ContainerElement = 'div'> = {
  as?: T;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

/**
 * Single 1100px max-width layout container aligned to the 8px spacing grid.
 */
export function Container<T extends ContainerElement = 'div'>({
  as,
  className = '',
  children,
  ...rest
}: ContainerProps<T>) {
  const Component = (as ?? 'div') as ElementType;
  return (
    <Component
      className={`mx-auto w-full max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
