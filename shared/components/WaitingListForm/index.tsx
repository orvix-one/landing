'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { joinWaitingList } from '@/app/actions/waiting-list';
import './styles.css';

export function WaitingListForm() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const hasContact = email.trim() || whatsapp.trim();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasContact) {
      setMessage(t('waitingList.errorAtLeastOne'));
      setStatus('error');
      return;
    }
    setStatus('loading');
    setMessage('');
    const result = await joinWaitingList({ email, whatsapp });
    if (result.success) {
      setStatus('success');
      setEmail('');
      setWhatsapp('');
      setMessage(t('waitingList.success'));
    } else {
      setStatus('error');
      setMessage(result.error ?? t('waitingList.error'));
    }
  }

  return (
    <section className="waiting-list" aria-label={t('waitingList.title')}>
      <p className="waiting-list__eyebrow">{t('waitingList.eyebrow')}</p>
      <h2 className="waiting-list__title">{t('waitingList.title')}</h2>
      <p className="waiting-list__subtitle">{t('waitingList.subtitle')}</p>
      <form className="waiting-list__form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('waitingList.placeholderEmail')}
          className="waiting-list__input"
          disabled={status === 'loading'}
          autoComplete="email"
          aria-label={t('waitingList.placeholderEmail')}
        />
        <input
          type="tel"
          name="whatsapp"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder={t('waitingList.placeholderWhatsApp')}
          className="waiting-list__input"
          disabled={status === 'loading'}
          autoComplete="tel"
          aria-label={t('waitingList.placeholderWhatsApp')}
        />
        <button
          type="submit"
          className="waiting-list__submit"
          disabled={status === 'loading' || !hasContact}
        >
          {status === 'loading' ? '…' : t('waitingList.submit')}
        </button>
      </form>
      {message && (
        <p className={`waiting-list__message waiting-list__message--${status}`} role="status">
          {message}
        </p>
      )}
    </section>
  );
}
