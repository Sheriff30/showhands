<script setup lang="ts">
import { Hand, Settings } from '@lucide/vue';
import { useI18n } from 'vue-i18n';
import { RouterLink, RouterView } from 'vue-router';

import AccountMenu from '@/components/shared/AccountMenu.vue';
import AppLogo from '@/components/shared/AppLogo.vue';
import GuestBanner from '@/components/shared/GuestBanner.vue';
import LanguageToggle from '@/components/shared/LanguageToggle.vue';
import MadeBy from '@/components/shared/MadeBy.vue';
import ThemeToggle from '@/components/shared/ThemeToggle.vue';

const LINKS = [
  { name: 'polls', label: 'nav.polls', icon: Hand },
  { name: 'settings', label: 'nav.settings', icon: Settings },
] as const;
const ACTIVE = 'text-accent! font-semibold md:bg-accent-subtle';

const { t } = useI18n();
</script>

<template>
  <a
    href="#main"
    class="sr-only z-60 rounded-md bg-fg px-3 py-2 text-fg-inverse focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
  >
    {{ t('app.skip') }}
  </a>
  <div class="flex min-h-dvh flex-col">
    <header class="sticky top-0 z-40 border-b border-border bg-surface">
      <div class="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 md:px-8">
        <RouterLink :to="{ name: 'polls' }" class="rounded-md focus-ring"><AppLogo /></RouterLink>
        <!-- Under the thumb on a phone, in the header on anything wider. -->
        <nav
          :aria-label="t('nav.main')"
          class="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:border-t max-md:border-border max-md:bg-surface max-md:pb-[env(safe-area-inset-bottom)]"
        >
          <ul class="flex gap-1 max-md:justify-around">
            <li v-for="{ name, label, icon } in LINKS" :key="name" class="max-md:grow">
              <RouterLink
                :to="{ name }"
                class="flex items-center gap-2 rounded-md px-3 text-sm text-fg-muted focus-ring hover:text-fg max-md:h-14 max-md:flex-col max-md:justify-center max-md:gap-1 max-md:text-xs md:h-9"
                :exact-active-class="ACTIVE"
                :active-class="name === 'polls' ? '' : ACTIVE"
              >
                <component :is="icon" aria-hidden="true" class="size-4 max-md:size-5" />
                {{ t(label) }}
              </RouterLink>
            </li>
          </ul>
        </nav>
        <div class="ms-auto flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
          <span class="ms-2"><AccountMenu /></span>
        </div>
      </div>
    </header>
    <GuestBanner />
    <main id="main" tabindex="-1" class="mx-auto w-full max-w-6xl grow px-4 py-8 outline-none md:px-8">
      <RouterView />
    </main>
    <!-- Clear of the menu under the thumb. -->
    <MadeBy class="max-md:pb-20" />
  </div>
</template>
