<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { RouterLink } from 'vue-router';

import { AppButton } from '@/components/ui';
import { useTitle } from '@/composables/useTitle';

const { t } = useI18n();
useTitle(() => t('notFound.title'));
</script>

<template>
  <main class="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-center">
    <p aria-hidden="true" class="figure text-fg-muted">404</p>
    <h1 class="text-xl font-semibold text-fg">{{ t('notFound.title') }}</h1>
    <p class="text-sm text-fg-muted">{{ t('notFound.text') }}</p>
    <AppButton as-child class="mt-3">
      <RouterLink :to="{ name: 'landing' }">{{ t('notFound.home') }}</RouterLink>
    </AppButton>
  </main>
</template>
