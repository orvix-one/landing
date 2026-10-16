import { CONTACT_SECTION } from '@/content/site';

export type ContactModality = 'cerrado' | 'continuo' | 'no-se' | '';

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  projectType: string;
  modality: ContactModality;
  budget: string;
  message: string;
}

export type ContactField = keyof ContactFormData;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactSubmitResult = { ok: true } | { ok: false; error: string };

export const EMPTY_CONTACT: ContactFormData = {
  name: '',
  company: '',
  email: '',
  whatsapp: '',
  projectType: '',
  modality: '',
  budget: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

/** Shared by the client (inline errors) and the server action (trust boundary). */
export function validateContact(data: ContactFormData): ContactErrors {
  const { errors: msg } = CONTACT_SECTION;
  const errors: ContactErrors = {};

  if (!data.name.trim()) errors.name = msg.required;
  if (!data.email.trim()) errors.email = msg.required;
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = msg.email;
  if (data.whatsapp.trim() && !PHONE_RE.test(data.whatsapp.trim())) errors.whatsapp = msg.whatsapp;
  if (!data.message.trim()) errors.message = msg.required;

  return errors;
}

export async function submitContact(data: ContactFormData): Promise<ContactSubmitResult> {
  if (Object.keys(validateContact(data)).length > 0) {
    return { ok: false, error: CONTACT_SECTION.errors.summary };
  }

  // TODO: connect the backend / email provider here (endpoint, auth, retries).
  // Until then the payload is accepted but not delivered anywhere.
  return { ok: true };
}
