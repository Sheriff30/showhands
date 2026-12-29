import { createI18n } from 'vue-i18n';

import ar from '@/locales/ar.json';
import en from '@/locales/en.json';

export const LANGUAGES = ['en', 'ar'] as const;
export type Language = (typeof LANGUAGES)[number];

export const directionOf = (language: Language) => (language === 'ar' ? 'rtl' : 'ltr');

const FORMS = ['zero', 'one', 'two', 'few', 'many', 'other'] as const;
const rules = new Intl.PluralRules('ar');

/** Arabic counts in six ways: "zero | one | two | few | many | other". A message with fewer forms keeps its last. */
export const arabicPlural = (count: number, forms: number) => Math.min(FORMS.indexOf(rules.select(count)), forms - 1);

const readLanguage = (): Language => {
  try {
    const kept = localStorage.getItem('language');
    if (kept === 'en' || kept === 'ar') return kept;
  } catch {
    // Storage blocked: the browser's own language decides.
  }
  return navigator.language.startsWith('ar') ? 'ar' : 'en';
};

export const i18n = createI18n({
  legacy: false,
  locale: readLanguage(),
  fallbackLocale: 'en',
  messages: { en, ar },
  pluralRules: { ar: arabicPlural },
});
