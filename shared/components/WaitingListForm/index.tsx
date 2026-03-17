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
  const [showFffCta, setShowFffCta] = useState(false);

  const hasContact = email.trim() || whatsapp.trim();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setShowFffCta(false);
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
      setMessage('');
      setShowFffCta(true);
    } else {
      setStatus('error');
      setMessage(result.error ?? t('waitingList.error'));
    }
  }

  function openFffAccess() {
    window.open('https://app.orvix.one', '_blank', 'noopener,noreferrer');
  }

  return (
    <section
      className={`waiting-list ${showFffCta ? 'waiting-list--success-mode' : ''}`.trim()}
      aria-label={t('waitingList.title')}
    >
      <p className="waiting-list__eyebrow">
        {showFffCta ? t('waitingList.fff.eyebrow') : t('waitingList.eyebrow')}
      </p>
      <h2 className="waiting-list__title">
        {showFffCta ? t('waitingList.fff.title') : t('waitingList.title')}
      </h2>
      <p className="waiting-list__subtitle">
        {showFffCta ? t('waitingList.fff.subtitle') : t('waitingList.subtitle')}
      </p>

      <div className="waiting-list__views">
        <form
          className="waiting-list__form waiting-list__view waiting-list__view--form"
          onSubmit={handleSubmit}
        >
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

        <div className="waiting-list__fff waiting-list__view waiting-list__view--fff">
          <button type="button" className="waiting-list__fff-cta" onClick={openFffAccess}>
            <span className="waiting-list__fff-cta-label">{t('waitingList.fff.buttonLabel')}</span>
          </button>
        </div>
      </div>

      {message && !showFffCta && (
        <p className={`waiting-list__message waiting-list__message--${status}`} role="status">
          {message}
        </p>
      )}
    </section>
  );
}
