import { cookies, headers } from "next/headers";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "./config";

const resolveLocale = (acceptLanguage: string, cookieLocale?: string): Locale => {
  if (cookieLocale && LOCALES.includes(cookieLocale as Locale)) {
    return cookieLocale as Locale;
  }
  const normalized = acceptLanguage.toLowerCase();
  const detected =
    LOCALES.find((locale) => normalized.includes(locale)) ?? DEFAULT_LOCALE;
  return detected;
};

export const getRequestLocale = async (): Promise<Locale> => {
  const requestHeaders = await headers();
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("orvixLng")?.value;
  const acceptLanguage = requestHeaders.get("accept-language") || "";

  return resolveLocale(acceptLanguage, cookieLocale);
};
