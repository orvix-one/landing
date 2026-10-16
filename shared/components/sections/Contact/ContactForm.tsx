'use client';

import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';
import { sendContact } from '@/app/actions/contact';
import {
  BUDGETS,
  CONTACT,
  CONTACT_SECTION,
  MODALITY_OPTIONS,
  OTHER_PROJECT_TYPE,
  SERVICES,
  whatsappUrl,
} from '@/content/site';
import {
  type ContactErrors,
  type ContactField,
  type ContactFormData,
  EMPTY_CONTACT,
  validateContact,
} from '@/lib/contact';
import { buttonClass } from '@/shared/components/ui/Button';
import { useContactStore } from '@/shared/store/contact';

type Status = 'idle' | 'loading' | 'success' | 'error';

const FIELD_ORDER: ContactField[] = ['name', 'email', 'whatsapp', 'message'];
const F = CONTACT_SECTION.fields;

export function ContactForm() {
  const [data, setData] = useState<ContactFormData>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const preselectedModality = useContactStore((state) => state.modality);
  const preselectedType = useContactStore((state) => state.projectType);

  useEffect(() => {
    if (preselectedModality) setData((prev) => ({ ...prev, modality: preselectedModality }));
  }, [preselectedModality]);

  useEffect(() => {
    if (preselectedType) setData((prev) => ({ ...prev, projectType: preselectedType }));
  }, [preselectedType]);

  function update(field: ContactField, value: string) {
    const next = { ...data, [field]: value } as ContactFormData;
    setData(next);
    if (submitted) setErrors(validateContact(next));
  }

  const onChange =
    (field: ContactField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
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
  const email = field('email', true);
  const whatsapp = field('whatsapp');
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
          {renderLabel('email', F.email, true)}
          <input {...email} type="email" autoComplete="email" className="contact-form__input" />
          {renderError('email')}
        </div>
        <div className="contact-form__field">
          {renderLabel('whatsapp', F.whatsapp)}
          <input {...whatsapp} type="tel" autoComplete="tel" className="contact-form__input" />
          {renderError('whatsapp')}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          {renderLabel('projectType', F.projectType)}
          <select
            id="contact-projectType"
            name="projectType"
            value={data.projectType}
            onChange={onChange('projectType')}
            disabled={status === 'loading'}
            className="contact-form__input"
          >
            <option value="">{CONTACT_SECTION.select}</option>
            {SERVICES.items.map((item) => (
              <option key={item.title} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value={OTHER_PROJECT_TYPE}>{OTHER_PROJECT_TYPE}</option>
          </select>
        </div>
        <div className="contact-form__field">
          {renderLabel('modality', F.modality)}
          <select
            id="contact-modality"
            name="modality"
            value={data.modality}
            onChange={onChange('modality')}
            disabled={status === 'loading'}
            className="contact-form__input"
          >
            <option value="">{CONTACT_SECTION.select}</option>
            {MODALITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="contact-form__field">
        {renderLabel('budget', F.budget)}
        <select
          id="contact-budget"
          name="budget"
          value={data.budget}
          onChange={onChange('budget')}
          disabled={status === 'loading'}
          className="contact-form__input"
        >
          <option value="">{CONTACT_SECTION.select}</option>
          {BUDGETS.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      <div className="contact-form__field">
        {renderLabel('message', F.message, true)}
        <textarea {...message} rows={5} className="contact-form__input" />
        {renderError('message')}
      </div>

      <button
        type="submit"
        className={buttonClass('primary', { block: true })}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? CONTACT_SECTION.sending : CONTACT_SECTION.submit}
      </button>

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
