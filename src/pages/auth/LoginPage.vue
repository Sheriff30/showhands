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

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const session = useSessionStore();
const failure = ref<'invalid' | 'failed'>();

const { values, errors, isSubmitting, submit } = useZodForm({
  schema: () => z.object({ email: z.email(t('auth.badEmail')), password: z.string().min(1, t('auth.noPassword')) }),
  initial: { email: '', password: '' },
  onSubmit: async (credentials) => {
    failure.value = undefined;
    try {
      await session.signIn(credentials);
      await router.replace(safeNext(route.query.next));
    } catch (error) {
      failure.value = (error as { code?: string }).code === 'invalid_credentials' ? 'invalid' : 'failed';
    }
  },
});
</script>

<template>
  <AuthHeading :title="t('auth.login.title')" :text="t('auth.login.text')" />
  <form novalidate class="flex flex-col gap-4" @submit="submit">
    <AppAlert v-if="failure" tone="danger">{{ t(`auth.login.${failure}`) }}</AppAlert>
    <AppField v-slot="control" is-required :label="t('auth.email')" :error="errors.email">
      <AppInput v-model="values.email" v-bind="control" type="email" autocomplete="email" dir="ltr" />
    </AppField>
    <AppField v-slot="control" is-required :label="t('auth.password')" :error="errors.password">
      <AppInput v-model="values.password" v-bind="control" type="password" autocomplete="current-password" dir="ltr" />
    </AppField>
    <RouterLink
      :to="{ name: 'forgot-password' }"
      class="self-end rounded-sm text-sm text-fg-muted underline underline-offset-4 focus-ring hover:text-fg"
    >
      {{ t('auth.login.forgot') }}
    </RouterLink>
    <AppButton type="submit" size="lg" :is-loading="isSubmitting">{{ t('auth.login.submit') }}</AppButton>
  </form>
  <p class="mt-6 text-center text-sm text-fg-muted">
    {{ t('auth.login.new') }}
    <RouterLink
      :to="{ name: 'sign-up', query: route.query }"
      class="rounded-sm font-medium text-fg underline underline-offset-4 focus-ring"
    >
      {{ t('auth.signUp.title') }}
    </RouterLink>
  </p>
  <AppButton as-child variant="ghost" class="mt-2 self-center">
    <RouterLink :to="{ name: 'demo' }">{{ t('demo.open') }}</RouterLink>
  </AppButton>
</template>
