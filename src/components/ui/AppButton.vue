<script setup lang="ts">
import { Primitive } from 'reka-ui';

import { cn } from '@/lib/cn';

import AppSpinner from './AppSpinner.vue';
import { button, type ButtonVariants } from './button';

type Props = {
  variant?: ButtonVariants['variant'];
  size?: ButtonVariants['size'];
  type?: 'button' | 'submit' | 'reset';
  /** Busy: it can't be pressed, and says so. */
  isLoading?: boolean;
  isDisabled?: boolean;
  /** Give the look to the one child instead: a link. */
  asChild?: boolean;
  class?: string;
};

const { variant, size, type = 'button', isLoading, isDisabled, asChild, class: className } = defineProps<Props>();
</script>

<template>
  <Primitive
    :as="asChild ? 'template' : 'button'"
    :as-child="asChild"
    :type="asChild ? undefined : type"
    :disabled="asChild ? undefined : isDisabled || isLoading"
    :aria-busy="isLoading || undefined"
    :class="cn(button({ variant, size }), className)"
  >
    <AppSpinner v-if="isLoading && !asChild" />
    <slot />
  </Primitive>
</template>
