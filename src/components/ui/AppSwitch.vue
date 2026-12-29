<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui';

const isOn = defineModel<boolean>({ default: false });
</script>

<template>
  <SwitchRoot
    v-model="isOn"
    class="relative h-5 w-9 shrink-0 cursor-pointer rounded-full bg-border-strong p-0.5 focus-ring transition-colors after:absolute after:-inset-2 disabled:opacity-50 data-[state=checked]:bg-accent"
  >
    <SwitchThumb
      class="block size-4 rounded-full bg-surface transition-transform data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4"
    />
  </SwitchRoot>
</template>
