<script setup lang="ts">
import { useTitle } from '@/composables/useTitle';

type Props = { title: string; text?: string };

const { title, text } = defineProps<Props>();
useTitle(() => title);
</script>

<template>
  <header class="mb-6 flex flex-col gap-1 text-center">
    <h1 class="text-xl font-semibold text-fg">{{ title }}</h1>
    <p v-if="text" class="text-sm text-fg-muted">{{ text }}</p>
  </header>
</template>
