<script setup lang="ts">
import { useTitle } from '@/composables/useTitle';

type Props = { title: string; description?: string };

const { title, description } = defineProps<Props>();
useTitle(() => title);
</script>

<template>
  <header class="flex flex-wrap items-start justify-between gap-4">
    <div class="flex flex-col gap-1">
      <h1 class="text-xl font-semibold text-fg">{{ title }}</h1>
      <p v-if="description" class="text-sm text-fg-muted">{{ description }}</p>
    </div>
    <slot />
  </header>
</template>
