import { computed, watchEffect } from 'vue';
import { useI18n } from 'vue-i18n';

import { directionOf, type Language } from '@/app/i18n';

/** The app's language and the direction it reads in. */
export function useLanguage() {
  const { locale } = useI18n({ useScope: 'global' });
  const language = computed(() => locale.value as Language);
  const direction = computed(() => directionOf(language.value));

  watchEffect(() => {
    document.documentElement.lang = language.value;
    document.documentElement.dir = direction.value;
  });

  const setLanguage = (next: Language) => {
    locale.value = next;
    try {
      localStorage.setItem('language', next);
    } catch {
      // Storage blocked: it lasts for this visit.
    }
  };

  return { language, direction, setLanguage };
}
