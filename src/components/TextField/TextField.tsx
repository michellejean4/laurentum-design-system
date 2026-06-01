import './TextField.css';
import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Field label — any noun phrase. Required. */
  label: string;
  /** Marks the field required and renders a `*` after the label. */
  required?: boolean;
  /** Guidance shown below the field. */
  helperText?: string;
  /** The fix — shown only when present, and overrides helperText. */
  errorText?: string;
  /** Optional trailing icon (validation or action). */
  iconEnd?: ReactNode;
}

/**
 * TextField — the core data-entry control.
 * Specified for accessibility first: clear labelling, visible focus, and
 * error messaging that tells the user what to fix. Built from Laurentum
 * tokens (radius `lg`, Poppins).
 */
export function TextField({
  label,
  required = false,
  helperText,
  errorText,
  iconEnd,
  disabled,
  id,
  className = '',
  ...rest
}: TextFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const describedById = `${fieldId}-desc`;
  const hasError = Boolean(errorText);
  const message = errorText ?? helperText;

  return (
    <div className={['lr-field', hasError ? 'lr-field--error' : '', disabled ? 'lr-field--disabled' : '', className].filter(Boolean).join(' ')}>
      <label className="lr-field__label" htmlFor={fieldId}>
        {label}
        {required && <span className="lr-field__required" aria-hidden="true"> *</span>}
      </label>

      <div className="lr-field__control">
        <input
          id={fieldId}
          className="lr-field__input"
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={message ? describedById : undefined}
          {...rest}
        />
        {(iconEnd || hasError) && (
          <span className="lr-field__icon" aria-hidden="true">
            {hasError ? '!' : iconEnd}
          </span>
        )}
      </div>

      {message && (
        <p id={describedById} className="lr-field__message">
          {message}
        </p>
      )}
    </div>
  );
}

export default TextField;
