'use client';

import { type ChangeEvent, type FormEvent, useRef, useState } from 'react';
import { sendContact } from '@/app/actions/contact';
import { CONTACT, CONTACT_SECTION, whatsappUrl } from '@/content/site';
import {
  type ContactErrors,
  type ContactField,
  type ContactFormData,
  EMPTY_CONTACT,
  validateContact,
} from '@/lib/contact';
import { buttonClass, Charge } from '@/shared/components/ui/Button';

type Status = 'idle' | 'loading' | 'success' | 'error';

const FIELD_ORDER: ContactField[] = ['name', 'whatsapp', 'email', 'message'];
const F = CONTACT_SECTION.fields;

export function ContactForm() {
  const [data, setData] = useState<ContactFormData>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  function update(field: ContactField, value: string) {
    const next = { ...data, [field]: value };
    setData(next);
    if (submitted) setErrors(validateContact(next));
  }

  const onChange =
    (field: ContactField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      update(field, event.target.value);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);

    const found = validateContact(data);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('loading');
    try {
      const result = await sendContact(data);
      if (result.ok) {
        setStatus('success');
        setData(EMPTY_CONTACT);
        setSubmitted(false);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const field = (name: ContactField, required = false) => ({
    id: `contact-${name}`,
    name,
    value: data[name],
    onChange: onChange(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    'aria-required': required || undefined,
    disabled: status === 'loading',
  });

  const renderLabel = (name: ContactField, label: string, required?: boolean) => (
    <label htmlFor={`contact-${name}`} className="contact-form__label">
      {label}
      {required ? (
        <span aria-hidden="true"> *</span>
      ) : (
        <span className="contact-form__optional"> {CONTACT_SECTION.optional}</span>
      )}
    </label>
  );

  const renderError = (name: ContactField) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="contact-form__error">
        {errors[name]}
      </p>
    ) : null;

  if (status === 'success') {
    return (
      <div className="contact-form contact-form--done" role="status">
        <h3 className="contact-form__done-title">{CONTACT_SECTION.success.title}</h3>
        <p>{CONTACT_SECTION.success.text}</p>
        <a
          href={whatsappUrl()}
          className={buttonClass('secondary')}
          target="_blank"
          rel="noopener noreferrer"
        >
          {CONTACT_SECTION.channels.whatsapp}
        </a>
      </div>
    );
  }

  const name = field('name', true);
  const company = field('company');
  const email = field('email');
  const whatsapp = field('whatsapp', true);
  const message = field('message', true);

  return (
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <div className="contact-form__field">
          {renderLabel('name', F.name, true)}
          <input {...name} type="text" autoComplete="name" className="contact-form__input" />
          {renderError('name')}
        </div>
        <div className="contact-form__field">
          {renderLabel('company', F.company)}
          <input
            {...company}
            type="text"
            autoComplete="organization"
            className="contact-form__input"
          />
        </div>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          {renderLabel('whatsapp', F.whatsapp, true)}
          <input {...whatsapp} type="tel" autoComplete="tel" className="contact-form__input" />
          {renderError('whatsapp')}
        </div>
        <div className="contact-form__field">
          {renderLabel('email', F.email)}
          <input {...email} type="email" autoComplete="email" className="contact-form__input" />
          {renderError('email')}
        </div>
      </div>

      <div className="contact-form__field">
        {renderLabel('message', F.message, true)}
        <textarea {...message} rows={5} className="contact-form__input" />
        {renderError('message')}
      </div>

      <Charge>
        <button
          type="submit"
          className={buttonClass('primary', { block: true })}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? CONTACT_SECTION.sending : CONTACT_SECTION.submit}
        </button>
      </Charge>

      <div aria-live="polite" className="contact-form__live">
        {submitted && Object.keys(errors).length > 0 && (
          <p className="contact-form__error">{CONTACT_SECTION.errors.summary}</p>
        )}
        {status === 'error' && (
          <p className="contact-form__error">
            <strong>{CONTACT_SECTION.error.title}</strong> {CONTACT_SECTION.error.text}{' '}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-form__link"
            >
              {CONTACT_SECTION.channels.whatsapp}
            </a>{' '}
            ·{' '}
            <a href={`mailto:${CONTACT.email}`} className="contact-form__link">
              {CONTACT.email}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
