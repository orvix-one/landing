/**
 * The only two buttons in the design system:
 * - primary: filled; on hover or focus it turns into the electric outline.
 * - secondary: the electric outline, always live; hover or focus raises the current.
 */

import './styles.css';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';
import { Charge } from './Charge';

export type ButtonVariant = 'primary' | 'secondary';

type Shared = {
  variant?: ButtonVariant;
  small?: boolean;
  block?: boolean;
  children: ReactNode;
};

const classes = ({ variant = 'primary', small, block }: Omit<Shared, 'children'>) =>
  clsx('btn', `btn--${variant}`, { 'btn--sm': small, 'btn--block': block });

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & Shared & { external?: boolean };

export function ButtonLink({
  variant = 'primary',
  small,
  block,
  external,
  className,
  children,
  ...rest
}: LinkProps) {
  return (
    <Charge variant={variant} block={block}>
      <a
        {...rest}
        className={clsx(classes({ variant, small, block }), className)}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    </Charge>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & Shared;

export function Button({
  variant = 'primary',
  small,
  block,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <Charge variant={variant} block={block}>
      <button {...rest} type={type} className={clsx(classes({ variant, small, block }), className)}>
        {children}
      </button>
    </Charge>
  );
}
