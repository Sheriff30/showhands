<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { RouterLink, useRouter } from 'vue-router';
import { z } from 'zod';

import { authApi } from '@/api/auth';
import { AppAlert, AppButton, AppField, AppInput } from '@/components/ui';
import { useZodForm } from '@/composables/useZodForm';
import { useSessionStore } from '@/stores/session';

import AuthHeading from './AuthHeading.vue';

const MIN_PASSWORD = 8;

const { t } = useI18n();
const router = useRouter();
const session = useSessionStore();
const hasFailed = ref(false);
// Supabase reads the session from the link's address.
void session.ready();

const { values, errors, isSubmitting, submit } = useZodForm({
  schema: () => z.object({ password: z.string().min(MIN_PASSWORD, t('auth.shortPassword', { count: MIN_PASSWORD })) }),
  initial: { password: '' },
  onSubmit: async ({ password }) => {
    hasFailed.value = false;
    try {
      await session.ready();
      await authApi.setPassword(password);
      await router.replace({ name: 'polls' });
    } catch {
      hasFailed.value = true;
    }
  },
});
</script>

<template>
  <AuthHeading :title="t('auth.reset.title')" />
  <form novalidate class="flex flex-col gap-4" @submit="submit">
    <AppAlert v-if="hasFailed" tone="danger">{{ t('auth.reset.failed') }}</AppAlert>
    <AppField v-slot="control" is-required :label="t('auth.reset.password')" :error="errors.password">
      <AppInput v-model="values.password" v-bind="control" type="password" autocomplete="new-password" dir="ltr" />
    </AppField>
    <AppButton type="submit" size="lg" :is-loading="isSubmitting">{{ t('auth.reset.submit') }}</AppButton>
  </form>
  <RouterLink
    :to="{ name: 'forgot-password' }"
    class="mt-6 self-center rounded-sm text-sm text-fg-muted underline underline-offset-4 focus-ring hover:text-fg"
  >
    {{ t('auth.reset.again') }}
  </RouterLink>
</template>
