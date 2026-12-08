'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { QuoteGateState } from '@/shared/components/quote/QuoteGate';
import { ACCESS_TOKEN, COOKIE_NAME, PASSWORD, QUOTE_PATH } from './access';

export async function unlock(_prev: QuoteGateState, formData: FormData): Promise<QuoteGateState> {
  const value = String(formData.get('password') ?? '')
    .trim()
    .toLowerCase();

  if (value !== PASSWORD) {
    return { error: 'Contraseña incorrecta' };
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, ACCESS_TOKEN, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: QUOTE_PATH,
    maxAge: 60 * 60 * 24 * 30,
  });

  redirect(QUOTE_PATH);
}
