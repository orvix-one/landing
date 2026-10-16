'use server';

import { type ContactFormData, type ContactSubmitResult, submitContact } from '@/lib/contact';

export async function sendContact(data: ContactFormData): Promise<ContactSubmitResult> {
  try {
    return await submitContact(data);
  } catch {
    return { ok: false, error: 'unexpected' };
  }
}
