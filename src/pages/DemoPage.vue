<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import { AppButton, AppSpinner } from '@/components/ui';
import { useTitle } from '@/composables/useTitle';
import { useSessionStore } from '@/stores/session';

const { t, locale } = useI18n();
const router = useRouter();
const session = useSessionStore();
const hasFailed = ref(false);
useTitle(() => t('demo.title'));

const start = async () => {
  hasFailed.value = false;
  try {
    await session.ready();
    // Whoever is signed in already has a place of their own.
    if (!session.user) await session.startDemo(locale.value);
    await router.replace('/app');
  } catch {
    hasFailed.value = true;
  }
};
onMounted(start);
</script>

<template>
  <main class="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
    <template v-if="hasFailed">
      <h1 class="text-xl font-semibold text-fg">{{ t('demo.failed') }}</h1>
      <p class="text-sm text-fg-muted">{{ t('demo.failedText') }}</p>
      <AppButton @click="start">{{ t('common.retry') }}</AppButton>
    </template>
    <template v-else>
      <AppSpinner class="size-6 text-accent" />
      <h1 role="status" class="text-md font-medium text-fg">{{ t('demo.loading') }}</h1>
    </template>
  </main>
</template>
