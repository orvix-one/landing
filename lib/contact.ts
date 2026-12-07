import { CONTACT_SECTION } from '@/content/site';

export type ContactModality = 'cerrado' | 'continuo' | 'fde' | 'no-se' | '';

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  projectType: string;
  modality: ContactModality;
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
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

/** Shared by the client (inline errors) and the server action (trust boundary). */
export function validateContact(data: ContactFormData): ContactErrors {
  const { errors: msg } = CONTACT_SECTION;
  const errors: ContactErrors = {};

  if (!data.name.trim()) errors.name = msg.required;
  if (!data.whatsapp.trim()) errors.whatsapp = msg.required;
  else if (!PHONE_RE.test(data.whatsapp.trim())) errors.whatsapp = msg.whatsapp;
  if (data.email.trim() && !EMAIL_RE.test(data.email.trim())) errors.email = msg.email;
  if (!data.message.trim()) errors.message = msg.required;

  return errors;
}
