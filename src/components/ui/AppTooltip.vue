<script setup lang="ts">
import { TooltipContent, TooltipPortal, TooltipRoot, TooltipTrigger } from 'reka-ui';

type Props = { label: string };

const { label } = defineProps<Props>();
</script>

<template>
  <TooltipRoot>
    <TooltipTrigger as-child>
      <slot />
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent
        :side-offset="6"
        :collision-padding="8"
        class="z-50 animate-in rounded-md bg-fg px-2 py-1 text-xs text-fg-inverse duration-fast fade-in-0"
      >
        {{ label }}
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>
