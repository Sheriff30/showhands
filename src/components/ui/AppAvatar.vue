<script setup lang="ts">
import { computed } from 'vue';

type Props = { name: string };

const { name } = defineProps<Props>();
const letters = computed(() =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join(''),
);
</script>

<template>
  <span
    aria-hidden="true"
    class="flex size-8 shrink-0 items-center justify-center rounded-full bg-hover text-xs font-medium text-fg uppercase"
  >
    {{ letters }}
  </span>
</template>
