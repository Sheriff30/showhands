<script setup lang="ts">
import { Check } from '@lucide/vue';
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui';

const isChecked = defineModel<boolean>({ default: false });
</script>

<template>
  <CheckboxRoot
    :model-value="isChecked"
    class="relative flex size-4 shrink-0 tactile cursor-pointer items-center justify-center rounded-sm border state-invalid border-border-strong bg-surface focus-ring after:absolute after:-inset-2 disabled:opacity-50 data-[state=checked]:border-accent data-[state=checked]:bg-accent"
    @update:model-value="(next) => (isChecked = next === true)"
  >
    <CheckboxIndicator class="draw-check text-accent-fg">
      <Check aria-hidden="true" class="size-3" stroke-width="3" />
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
