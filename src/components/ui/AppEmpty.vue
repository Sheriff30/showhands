<script setup lang="ts">
import type { Component } from 'vue';

type Props = { title: string; description?: string; icon?: Component };

const { title, description, icon } = defineProps<Props>();
</script>

<template>
  <div class="flex flex-col items-center gap-1 px-6 py-14 text-center">
    <component :is="icon" v-if="icon" aria-hidden="true" class="mb-3 size-8 text-fg-muted" stroke-width="1.5" />
    <p class="text-md font-semibold text-fg">{{ title }}</p>
    <p v-if="description" class="max-w-sm text-sm text-fg-muted">{{ description }}</p>
    <div class="mt-4 flex gap-2 empty:hidden"><slot /></div>
  </div>
</template>
