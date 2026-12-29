<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { RouterLink } from 'vue-router';

import { useSessionStore } from '@/stores/session';

const { t } = useI18n();
const session = useSessionStore();
</script>

<template>
  <aside
    v-if="session.user?.isGuest"
    :aria-label="t('demo.title')"
    class="bg-accent-subtle px-4 py-2 text-center text-sm text-fg"
  >
    {{ t('demo.banner') }}
    <RouterLink
      :to="{ name: 'sign-up' }"
      class="rounded-sm font-semibold text-fg underline underline-offset-4 focus-ring"
    >
      {{ t('auth.signUp.title') }}
    </RouterLink>
  </aside>
</template>
