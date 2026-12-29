import { cleanup } from '@testing-library/vue';
import { afterEach, beforeEach } from 'vitest';

import { i18n } from '@/app/i18n';
import { queryClient } from '@/app/query';

beforeEach(() => {
  i18n.global.locale.value = 'en';
});
afterEach(() => {
  cleanup();
  queryClient.clear();
  localStorage.clear();
});
