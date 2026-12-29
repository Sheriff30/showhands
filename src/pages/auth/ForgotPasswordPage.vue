<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { RouterLink } from 'vue-router';
import { z } from 'zod';

import { authApi } from '@/api/auth';
import { AppAlert, AppButton, AppField, AppInput } from '@/components/ui';
import { useZodForm } from '@/composables/useZodForm';

import AuthHeading from './AuthHeading.vue';

const { t } = useI18n();
const hasFailed = ref(false);
const sentTo = ref<string>();

const { values, errors, isSubmitting, submit } = useZodForm({
  schema: () => z.object({ email: z.email(t('auth.badEmail')) }),
  initial: { email: '' },
  onSubmit: async ({ email }) => {
    hasFailed.value = false;
    try {
      await authApi.requestPasswordReset(email);
      sentTo.value = email;
    } catch {
      hasFailed.value = true;
    }
  },
});
</script>

<template>
  <AuthHeading :title="t('auth.forgot.title')" :text="t('auth.forgot.text')" />
  <!-- The same words whether or not there is an account, so nobody can find out who has one. -->
  <AppAlert v-if="sentTo" tone="success">{{ t('auth.forgot.sent', { email: sentTo }) }}</AppAlert>
  <form v-else novalidate class="flex flex-col gap-4" @submit="submit">
    <AppAlert v-if="hasFailed" tone="danger">{{ t('auth.forgot.failed') }}</AppAlert>
    <AppField v-slot="control" is-required :label="t('auth.email')" :error="errors.email">
      <AppInput v-model="values.email" v-bind="control" type="email" autocomplete="email" dir="ltr" />
    </AppField>
    <AppButton type="submit" size="lg" :is-loading="isSubmitting">{{ t('auth.forgot.submit') }}</AppButton>
  </form>
  <RouterLink
    :to="{ name: 'login' }"
    class="mt-6 self-center rounded-sm text-sm text-fg-muted underline underline-offset-4 focus-ring hover:text-fg"
  >
    {{ t('auth.forgot.back') }}
  </RouterLink>
</template>
