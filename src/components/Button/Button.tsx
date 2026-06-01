import './Button.css';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. Never more than one primary in a view. */
  variant?: ButtonVariant;
  /** Control height. sm 36 · md 46 · lg 56. */
  size?: ButtonSize;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  /** Awaiting a response — shows a spinner and sets aria-busy. */
  loading?: boolean;
  /** Optional leading icon. */
  iconStart?: ReactNode;
  /** Optional trailing icon. */
  iconEnd?: ReactNode;
  /** Verb-led label, 1–3 words. */
  children?: ReactNode;
}

/**
 * Button — the primary interactive control.
 * One specification: anatomy, variants, sizes, states and behaviour, so every
 * button in the product is the same button. Built from Laurentum tokens
 * (radius `lg`, Poppins label).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  iconStart,
  iconEnd,
  className = '',
  children,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = [
    'lr-btn',
    `lr-btn--${variant}`,
    `lr-btn--${size}`,
    fullWidth ? 'lr-btn--block' : '',
    loading ? 'lr-btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading && <span className="lr-btn__spinner" aria-hidden="true" />}
      {!loading && iconStart && <span className="lr-btn__icon">{iconStart}</span>}
      {children && <span className="lr-btn__label">{children}</span>}
      {!loading && iconEnd && <span className="lr-btn__icon">{iconEnd}</span>}
    </button>
  );
}

export default Button;
