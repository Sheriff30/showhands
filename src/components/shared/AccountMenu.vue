<script setup lang="ts">
import { LogOut, Settings } from '@lucide/vue';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import { AppAvatar, AppMenu, AppMenuItem } from '@/components/ui';
import { useSessionStore } from '@/stores/session';

const { t } = useI18n();
const router = useRouter();
const session = useSessionStore();
const name = computed(() => session.user?.name || session.user?.email || t('account.guest'));

const handleSignOut = async () => {
  const wasGuest = session.user?.isGuest;
  await session.signOut().catch(() => undefined);
  await router.push({ name: wasGuest ? 'landing' : 'login' });
};
</script>

<template>
  <AppMenu v-if="session.user">
    <template #trigger>
      <button type="button" class="cursor-pointer rounded-full focus-ring" :aria-label="t('account.open', { name })">
        <AppAvatar :name="name" />
      </button>
    </template>
    <div class="mb-1 border-b border-border-subtle px-2 pt-1 pb-2">
      <p class="truncate text-sm font-medium text-fg">
        <bdi>{{ name }}</bdi>
      </p>
      <p v-if="session.user.email" class="truncate text-xs text-fg-muted">
        <bdi>{{ session.user.email }}</bdi>
      </p>
    </div>
    <AppMenuItem @select="router.push({ name: 'settings' })">
      <Settings aria-hidden="true" />
      {{ t('nav.settings') }}
    </AppMenuItem>
    <AppMenuItem @select="handleSignOut">
      <LogOut aria-hidden="true" class="rtl:-scale-x-100" />
      {{ t(session.user.isGuest ? 'account.leaveDemo' : 'account.signOut') }}
    </AppMenuItem>
  </AppMenu>
</template>
