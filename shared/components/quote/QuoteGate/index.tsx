'use client';

import './styles.css';

import { useActionState } from 'react';
import { buttonClass } from '@/shared/components/ui/Button';
import { Wordmark } from '@/shared/components/ui/Wordmark';

export type QuoteGateState = { error?: string };

type Props = {
  action: (state: QuoteGateState, formData: FormData) => Promise<QuoteGateState>;
};

export function QuoteGate({ action }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <main className="quote-gate">
      <form className="quote-gate__card" action={formAction}>
        <p className="quote-gate__brand" aria-label="Orvix">
          <Wordmark lockup="above" spin />
        </p>
        <label className="quote-gate__label" htmlFor="quote-password">
          Contraseña
        </label>
        <input
          id="quote-password"
          className="quote-gate__input"
          name="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? 'quote-password-error' : undefined}
        />
        {state.error && (
          <p id="quote-password-error" className="quote-gate__error" role="alert">
            {state.error}
          </p>
        )}
        <button
          className={buttonClass('primary', { block: true })}
          type="submit"
          disabled={pending}
        >
          {pending ? 'Verificando…' : 'Ingresar'}
        </button>
      </form>
    </main>
  );
}
