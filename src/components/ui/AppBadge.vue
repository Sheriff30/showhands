<script setup lang="ts">
import { cva } from 'class-variance-authority';

type Props = { tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'accent' };

const { tone } = defineProps<Props>();

const badge = cva(
  'inline-flex items-center gap-1.5 text-2xs font-semibold smallcaps whitespace-nowrap underline-tone',
  {
    variants: {
      tone: {
        neutral: 'text-fg-muted',
        success: 'text-success',
        warning: 'text-warning',
        danger: 'text-danger',
        accent: 'text-accent',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
);
</script>

<template>
  <span :class="badge({ tone })">
    <span aria-hidden="true" class="size-1.5 rounded-full bg-current" />
    <slot />
  </span>
</template>
