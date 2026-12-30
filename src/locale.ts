import { loadTranslations } from '@angular/localize';

export const LOCALES = ['en', 'de'] as const;
export type Locale = (typeof LOCALES)[number];

export interface LocaleSelection {
  locale: Locale;
  /** Everything before the first route, such as "/de/". The router never sees it. */
  baseHref: string;
}

/**
 * Reads the locale from the first segment after <base href>. Without one, picks
 * the language of the browser and adds it to the URL.
 */
export async function selectLocale(): Promise<LocaleSelection> {
  const base = new URL(document.baseURI).pathname;
  const path = location.pathname.startsWith(base) ? location.pathname.slice(base.length) : '';
  const first = path.split('/')[0];
  const requested = LOCALES.find((locale) => locale === first);
  const locale = requested ?? (navigator.language.startsWith('de') ? 'de' : 'en');

  if (!requested) {
    history.replaceState(null, '', `${base}${locale}/${path}${location.search}${location.hash}`);
  }
  if (locale === 'de') {
    loadTranslations((await import('./locale/messages.de.json')).default.translations);
  }
  document.documentElement.lang = locale;
  return { locale, baseHref: `${base}${locale}/` };
}
