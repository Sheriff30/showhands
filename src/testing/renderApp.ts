import { VueQueryPlugin } from '@tanstack/vue-query';
import { render } from '@testing-library/vue';
import { createPinia, setActivePinia } from 'pinia';
import { createMemoryHistory } from 'vue-router';

import { i18n } from '@/app/i18n';
import { queryClient } from '@/app/query';
import { createAppRouter } from '@/app/router';
import App from '@/App.vue';

/** The whole app at an address, as a visitor finds it. Say what `@/api/*` answers with `vi.mock`. */
export async function renderApp(path: string) {
  const pinia = createPinia();
  setActivePinia(pinia);
  const router = createAppRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  const view = render(App, { global: { plugins: [pinia, i18n, [VueQueryPlugin, { queryClient }], router] } });
  return { ...view, router };
}
