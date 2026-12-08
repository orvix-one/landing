import { cookies } from 'next/headers';

export const QUOTE_PATH = '/cotizaciones/control-ganadero';
export const COOKIE_NAME = 'cg_access';
export const PASSWORD = 'ganaderia26';
export const ACCESS_TOKEN = 'cg-relevamiento-2026';

export async function isUnlocked() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value === ACCESS_TOKEN;
}
