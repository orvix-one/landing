'use server';

import { CONTACT_SECTION, MODALITY_OPTIONS } from '@/content/site';
import { type ContactFormData, type ContactSubmitResult, validateContact } from '@/lib/contact';
import { escapeHtml, sendTelegramMessage } from '@/lib/telegram';

const MAX_MESSAGE = 3000;

function formatContactMessage(data: ContactFormData): string {
  const F = CONTACT_SECTION.fields;
  const modality = MODALITY_OPTIONS.find((option) => option.value === data.modality)?.label;
  const phone = data.whatsapp.trim();
  const waLink = `https://wa.me/${phone.replace(/\D/g, '')}`;

  const line = (label: string, value?: string) =>
    value?.trim() ? `<b>${label}:</b> ${escapeHtml(value.trim())}` : null;

  return [
    '📩 <b>Nuevo contacto — Landing</b>',
    '',
    line(F.name, data.name),
    line(F.company, data.company),
    `<b>${F.whatsapp}:</b> <a href="${waLink}">${escapeHtml(phone)}</a>`,
    line(F.email, data.email),
    line(F.projectType, data.projectType),
    line(F.modality, modality),
    '',
    `<b>${F.message}:</b>`,
    escapeHtml(data.message.trim().slice(0, MAX_MESSAGE)),
  ]
    .filter((part) => part !== null)
    .join('\n');
}

export async function sendContact(data: ContactFormData): Promise<ContactSubmitResult> {
  if (Object.keys(validateContact(data)).length > 0) {
    return { ok: false, error: CONTACT_SECTION.errors.summary };
  }

  try {
    await sendTelegramMessage(formatContactMessage(data));
    return { ok: true };
  } catch (error) {
    // biome-ignore lint/suspicious/noConsole: surfaces delivery failures in Vercel logs
    console.error('[contact] delivery failed', error);
    return { ok: false, error: 'unexpected' };
  }
}
