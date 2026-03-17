'use server';

import { submitWaitingList, type WaitingListPayload } from '@/lib/orvix-client';

export async function joinWaitingList(contact: {
  email?: string;
  whatsapp?: string;
}): Promise<{ success: boolean; error?: string }> {
  const email = contact.email?.trim() ?? '';
  const whatsapp = contact.whatsapp?.trim() ?? '';

  if (!email && !whatsapp) {
    return { success: false, error: 'Please enter your email or WhatsApp number.' };
  }

  const payload: WaitingListPayload = {};
  if (email) payload.email = email;
  if (whatsapp) payload.whatsapp = whatsapp;

  const result = await submitWaitingList(payload);
  if (!result.ok) {
    return { success: false, error: result.error ?? 'Something went wrong.' };
  }
  return { success: true };
}
