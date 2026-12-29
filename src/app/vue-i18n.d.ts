import type en from '@/locales/en.json';

type Messages = typeof en;

// Every `t('…')` is checked against the English file; `locales.test.ts` keeps the Arabic one equal to it.
declare module 'vue-i18n' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefineLocaleMessage extends Messages {}
}
