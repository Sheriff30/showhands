<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { z } from 'zod';

import { safeNext } from '@/app/router';
import { AppAlert, AppButton, AppField, AppInput } from '@/components/ui';
import { useZodForm } from '@/composables/useZodForm';
import { useSessionStore } from '@/stores/session';

import AuthHeading from './AuthHeading.vue';

const MIN_PASSWORD = 8;

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const session = useSessionStore();
const failure = ref<'weak' | 'failed'>();
const sentTo = ref<string>();

const { values, errors, isSubmitting, submit } = useZodForm({
  schema: () =>
    z.object({
      name: z.string().trim().min(1, t('auth.noName')).max(60),
      email: z.email(t('auth.badEmail')),
      password: z.string().min(MIN_PASSWORD, t('auth.shortPassword', { count: MIN_PASSWORD })),
    }),
  initial: { name: '', email: '', password: '' },
  onSubmit: async (account) => {
    failure.value = undefined;
    try {
      if (await session.signUp(account)) await router.replace(safeNext(route.query.next));
      else sentTo.value = account.email;
    } catch (error) {
      failure.value = (error as { code?: string }).code === 'weak_password' ? 'weak' : 'failed';
    }
  },
});
</script>

<template>
  <AuthHeading :title="t('auth.signUp.title')" :text="t('auth.signUp.text')" />
  <AppAlert v-if="sentTo" tone="success">{{ t('auth.signUp.confirm', { email: sentTo }) }}</AppAlert>
  <form v-else novalidate class="flex flex-col gap-4" @submit="submit">
    <AppAlert v-if="failure" tone="danger">{{ t(`auth.signUp.${failure}`) }}</AppAlert>
    <AppField v-slot="control" is-required :label="t('auth.name')" :error="errors.name">
      <AppInput v-model="values.name" v-bind="control" autocomplete="name" maxlength="60" />
    </AppField>
    <AppField v-slot="control" is-required :label="t('auth.email')" :error="errors.email">
      <AppInput v-model="values.email" v-bind="control" type="email" autocomplete="email" dir="ltr" />
    </AppField>
    <AppField
      v-slot="control"
      is-required
      :label="t('auth.password')"
      :hint="t('auth.shortPassword', { count: MIN_PASSWORD })"
      :error="errors.password"
    >
      <AppInput v-model="values.password" v-bind="control" type="password" autocomplete="new-password" dir="ltr" />
    </AppField>
    <AppButton type="submit" size="lg" :is-loading="isSubmitting">{{ t('auth.signUp.submit') }}</AppButton>
  </form>
  <p class="mt-6 text-center text-sm text-fg-muted">
    {{ t('auth.signUp.have') }}
    <RouterLink
      :to="{ name: 'login', query: route.query }"
      class="rounded-sm font-medium text-fg underline underline-offset-4 focus-ring"
    >
      {{ t('auth.login.title') }}
    </RouterLink>
  </p>
</template>
