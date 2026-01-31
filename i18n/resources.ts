import enTranslations from "./locales/en.json";
import esTranslations from "./locales/es.json";
import type { Resource } from "i18next";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "./config";

const resourceMap = {
  en: enTranslations,
  es: esTranslations,
} as const;

export const resources: Resource = Object.fromEntries(
  LOCALES.map((locale) => [locale, { translation: resourceMap[locale] }])
) as Resource;

export const getLocaleOrDefault = (value?: string): Locale => {
  if (value && LOCALES.includes(value as Locale)) {
    return value as Locale;
  }
  return DEFAULT_LOCALE;
};
