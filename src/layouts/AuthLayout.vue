<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';

import AppLogo from '@/components/shared/AppLogo.vue';
import LanguageToggle from '@/components/shared/LanguageToggle.vue';
import MadeBy from '@/components/shared/MadeBy.vue';
import ThemeToggle from '@/components/shared/ThemeToggle.vue';
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <header class="flex items-center justify-between p-4">
      <RouterLink :to="{ name: 'landing' }" class="rounded-md focus-ring"><AppLogo /></RouterLink>
      <div class="flex items-center gap-1">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
    <main class="mx-auto flex w-full max-w-sm grow flex-col justify-center px-4 py-10">
      <RouterView />
    </main>
    <MadeBy />
  </div>
</template>
