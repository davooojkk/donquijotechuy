export const DEFAULT_LOCALE = "es";

export const LOCALES = {
  es: {
    label: "Español",
    htmlLang: "es-UY",
    ogLocale: "es_UY",
    intlLocale: "es-UY",
  },
  en: {
    label: "English",
    htmlLang: "en-US",
    ogLocale: "en_US",
    intlLocale: "en-US",
  },
  pt: {
    label: "Português",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    intlLocale: "pt-BR",
  },
};

export const LOCALE_CODES = Object.keys(LOCALES);

export function normalizeLocale(value) {
  if (typeof value !== "string") return DEFAULT_LOCALE;
  const base = value.trim().toLowerCase().split(/[-_]/)[0];
  return LOCALE_CODES.includes(base) ? base : DEFAULT_LOCALE;
}
