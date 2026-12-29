import { watchEffect } from 'vue';
import { useI18n } from 'vue-i18n';

/** The browser tab's title: the page, then the app. */
export function useTitle(title: () => string) {
  const { t } = useI18n();
  watchEffect(() => {
    document.title = `${title()} · ${t('app.name')}`;
  });
}
