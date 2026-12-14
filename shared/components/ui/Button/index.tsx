import './styles.css';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';
import { Charge } from './Charge';

export { Charge };

export type ButtonVariant = 'primary' | 'secondary';

export function buttonClass(
  variant: ButtonVariant = 'primary',
  opts?: { small?: boolean; block?: boolean }
) {
  return clsx('btn', `btn--${variant}`, { 'btn--sm': opts?.small, 'btn--block': opts?.block });
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
  small?: boolean;
  block?: boolean;
  external?: boolean;
  charged?: boolean;
  children: ReactNode;
};

/** Link styled as a button. Every CTA on the page is an anchor to #contacto or WhatsApp. */
export function ButtonLink({
  variant = 'primary',
  small,
  block,
  external,
  charged,
  className,
  children,
  ...rest
}: Props) {
  const link = (
    <a
      {...rest}
      className={clsx(buttonClass(variant, { small, block }), className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
  return charged ? <Charge>{link}</Charge> : link;
}
