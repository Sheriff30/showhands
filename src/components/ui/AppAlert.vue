<script setup lang="ts">
import { CircleAlert, CircleCheck, Info, TriangleAlert } from '@lucide/vue';

type Props = { tone?: 'info' | 'success' | 'warning' | 'danger' };

const { tone = 'info' } = defineProps<Props>();

const LOOKS = {
  info: { icon: Info, box: 'border-info/30 bg-info-subtle', sign: 'text-info' },
  success: { icon: CircleCheck, box: 'border-success/30 bg-success-subtle', sign: 'text-success' },
  warning: { icon: TriangleAlert, box: 'border-warning/30 bg-warning-subtle', sign: 'text-warning' },
  danger: { icon: CircleAlert, box: 'border-danger/30 bg-danger-subtle', sign: 'text-danger' },
} as const;
</script>

<template>
  <div
    :role="tone === 'danger' ? 'alert' : 'status'"
    class="flex items-start gap-2.5 rounded-lg border p-3 text-sm text-fg"
    :class="LOOKS[tone].box"
  >
    <component :is="LOOKS[tone].icon" aria-hidden="true" class="mt-0.5 size-4 shrink-0" :class="LOOKS[tone].sign" />
    <div><slot /></div>
  </div>
</template>
